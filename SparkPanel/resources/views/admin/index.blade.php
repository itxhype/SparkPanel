@extends('layouts.admin')

@section('title')
    SparkPanel Administration
@endsection

@section('content-header')
    <h1>SparkPanel Overview<small>Electric Yellow Edition Control Center</small></h1>
    <ol class="breadcrumb">
        <li><a href="{{ route('admin.index') }}">Admin</a></li>
        <li class="active">Dashboard</li>
    </ol>
@endsection

@section('content')
<div class="row">
    <div class="col-xs-12">
        <div class="box box-warning" style="border-top-color: #facc15; background: #141821; color: #fff;">
            <div class="box-header with-border">
                <h3 class="box-title" style="color: #facc15; font-weight: bold;">SparkPanel System Status</h3>
            </div>
            <div class="box-body">
                Running <strong>SparkPanel v{{ config('sparkpanel.version', '1.0.0') }}</strong>. All nodes, containers, and yellow theme assets are active.
            </div>
        </div>
    </div>
</div>
@endsection
