#!/bin/bash

# SparkPanel Official All-in-One Installer
BOLD_RED='\033[1;31m'
YELLOW='\033[1;33m'
WHITE='\033[1;37m'
GRAY='\033[0;90m'
GREEN='\033[0;32m'
NC='\033[0m'

if [ "$EUID" -ne 0 ]; then
  echo -e "${BOLD_RED}[ERROR] Please run as root (use: sudo su)${NC}"
  exit 1
fi

clear
echo -e "${BOLD_RED}"
cat << "EOF"
███████╗██████╗  █████╗ ██████╗ ██╗  ██╗██████╗  █████╗ ███╗   ██╗███████╗██╗     
██╔════╝██╔══██╗██╔══██╗██╔══██╗██║ ██╔╝██╔══██╗██╔══██╗████╗  ██║██╔════╝██║     
███████╗██████╔╝███████║██████╔╝█████╔╝ ██████╔╝███████║██╔██╗ ██║█████╗  ██║     
╚════██║██╔═══╝ ██╔══██║██╔══██╗██╔═██╗ ██╔═══╝ ██╔══██║██║╚██╗██║██╔══╝  ██║     
███████║██║     ██║  ██║██║  ██║██║  ██╗██║     ██║  ██║██║ ╚████║███████╗███████╗
╚══════╝╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝  ╚═╝╚═╝  ╚═══╝╚══════╝╚══════╝
EOF
echo -e "${NC}${YELLOW}===================================================================================${NC}"
echo -e "${WHITE}                     ALL-IN-ONE HOSTING PANEL INSTALLER                            ${NC}"
echo -e "${YELLOW}===================================================================================${NC}"
echo ""
echo -e "${WHITE}Select an installation option:${NC}"
echo -e "  ${YELLOW}[1]${WHITE} Install Panel ${GRAY}(Production Stable + Full Yellow UI Build)${NC}"
echo -e "  ${YELLOW}[2]${WHITE} Install Dev Panel ${GRAY}(Development Mode + Build Tools)${NC}"
echo -e "  ${YELLOW}[3]${WHITE} Install Wings ${GRAY}(Node Daemon + Docker)${NC}"
echo -e "  ${YELLOW}[4]${WHITE} Install Both ${GRAY}(Panel + Wings on Same Machine)${NC}"
echo -e "  ${YELLOW}[5]${WHITE} Install Spark Addons Pack ${GRAY}(Extensions, Plugin Installer, Splitter)${NC}"
echo -e "  ${YELLOW}[6]${WHITE} Setup Cloudflare Tunnel ${GRAY}(Host Without Open Ports / IPv4)${NC}"
echo -e "  ${YELLOW}[7]${WHITE} Uninstall Panel / Wings ${GRAY}(Clean Removal)${NC}"
echo -e "  ${YELLOW}[0]${WHITE} Exit${NC}"
echo ""
read -p "$(echo -e ${BOLD_RED}"Enter your choice [0-7]: "${NC})" choice

REPO_URL="https://github.com/hypeminemusics-lab/SparkPanel.git"
PANEL_DIR="/var/www/pterodactyl"
TMP_SPARK="/tmp/sparkpanel-src"

deploy_spark_ui() {
    echo -e "\n${YELLOW}[*] Fetching SparkPanel Custom UI & Components...${NC}"
    if [ ! -d "$PANEL_DIR" ]; then
        echo -e "${BOLD_RED}[!] Panel directory not found! Install Panel first.${NC}"
        return
    fi

    rm -rf "$TMP_SPARK"
    git clone "$REPO_URL" "$TMP_SPARK"

    echo -e "${YELLOW}[*] Injecting SparkPanel Config, Blade Views, Assets & React UI...${NC}"
    cp -rf "$TMP_SPARK/config/"* "$PANEL_DIR/config/"
    cp -rf "$TMP_SPARK/public/"* "$PANEL_DIR/public/"
    cp -rf "$TMP_SPARK/resources/views/"* "$PANEL_DIR/resources/views/"
    cp -rf "$TMP_SPARK/resources/scripts/"* "$PANEL_DIR/resources/scripts/"
    cp -f "$TMP_SPARK/tailwind.config.js" "$PANEL_DIR/tailwind.config.js"

    sed -i 's/APP_NAME=.*/APP_NAME=SparkPanel/g' "$PANEL_DIR/.env"

    echo -e "${YELLOW}[*] Compiling SparkPanel Frontend Assets (Yarn Build)...${NC}"
    cd "$PANEL_DIR" || exit
    if ! command -v yarn &> /dev/null; then
        curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
        apt-get install -y nodejs
        npm install -g yarn
    fi

    yarn install --frozen-lockfile
    NODE_OPTIONS=--openssl-legacy-provider yarn build:production

    php artisan view:clear
    php artisan config:clear
    php artisan route:clear
    chown -R www-data:www-data "$PANEL_DIR"/*
    rm -rf "$TMP_SPARK"

    echo -e "${GREEN}[+] SparkPanel Full Custom UI & Yellow Theme built successfully!${NC}"
}

install_panel() {
    echo -e "\n${YELLOW}[*] Starting SparkPanel Production Installation...${NC}"
    bash <(curl -s https://pterodactyl-installer.se) <<EOF
0
EOF
    deploy_spark_ui
}

install_dev_panel() {
    echo -e "\n${YELLOW}[*] Setting up SparkPanel DEV Environment...${NC}"
    apt update -y && apt install -y curl tar unzip git nodejs npm composer
    mkdir -p "$PANEL_DIR" && cd "$PANEL_DIR" || exit
    git clone https://github.com/pterodactyl/panel.git .
    git checkout develop
    cp .env.example .env
    sed -i 's/APP_ENV=production/APP_ENV=local/g' .env
    sed -i 's/APP_DEBUG=false/APP_DEBUG=true/g' .env
    sed -i 's/APP_NAME=.*/APP_NAME=SparkPanel-Dev/g' .env
    composer install --no-interaction --optimize-autoloader
    php artisan key:generate --force
    deploy_spark_ui
    echo -e "${GREEN}[+] SparkPanel Dev Environment ready at $PANEL_DIR${NC}"
}

install_wings() {
    echo -e "\n${YELLOW}[*] Starting SparkPanel Wings (Node) Installation...${NC}"
    bash <(curl -s https://pterodactyl-installer.se) <<EOF
1
EOF
    echo -e "${GREEN}[+] SparkPanel Node installed! Configure your node token from Admin Panel.${NC}"
}

install_spark_addons() {
    echo -e "\n${YELLOW}[*] Installing SparkPanel Addon Engine...${NC}"
    if [ ! -d "$PANEL_DIR" ]; then
        echo -e "${BOLD_RED}[!] Please install the Panel first (Option 1 or 2).${NC}"
        exit 1
    fi
    apt update -y && apt install -y ca-certificates curl gnupg zip unzip git wget
    cd "$PANEL_DIR" || exit
    wget "$(curl -s https://api.github.com/repos/BlueprintFramework/framework/releases/latest | grep 'browser_download_url' | cut -d '"' -f 4)" -O release.zip
    unzip -o release.zip
    chmod +x blueprint.sh
    bash blueprint.sh
    echo -e "${GREEN}[+] SparkPanel Addon Engine installed!${NC}"
}

install_cf_tunnel() {
    echo -e "\n${YELLOW}[*] Installing Cloudflare Tunnel...${NC}"
    curl -L --output cloudflared.deb https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb
    dpkg -i cloudflared.deb && rm -f cloudflared.deb
    echo -e "${GREEN}[+] Tunnel installed! Run 'cloudflared service install <YOUR_TOKEN>' to connect your domain.${NC}"
}

uninstall_all() {
    echo -e "\n${BOLD_RED}[!] Launching SparkPanel Uninstaller...${NC}"
    bash <(curl -s https://pterodactyl-installer.se) <<EOF
6
EOF
}

case $choice in
    1) install_panel ;;
    2) install_dev_panel ;;
    3) install_wings ;;
    4) install_panel && install_wings ;;
    5) install_spark_addons ;;
    6) install_cf_tunnel ;;
    7) uninstall_all ;;
    0) exit 0 ;;
    *) echo -e "${BOLD_RED}Invalid choice!${NC}" && exit 1 ;;
esac
