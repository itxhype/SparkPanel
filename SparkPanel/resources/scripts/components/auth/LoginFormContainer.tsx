import React, { forwardRef } from 'react';
import { Form } from 'formik';
import FlashMessageRender from '@/components/FlashMessageRender';

type Props = React.DetailedHTMLProps<React.FormHTMLAttributes<HTMLFormElement>, HTMLFormElement> & {
    title?: string;
};

export default forwardRef<HTMLFormElement, Props>(({ title, children, ...props }, ref) => (
    <div className="w-full max-w-md mx-auto px-4">
        <div className="text-center mb-6">
            <img src="/assets/spark-logo.svg" alt="SparkPanel" className="w-16 h-16 mx-auto mb-3 shadow-spark-glow rounded-2xl" />
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
                {title || 'Sign In to SparkPanel'}
            </h2>
            <p className="text-sm text-neutral-400 mt-1">High-Speed Game & Cloud Control Center</p>
        </div>
        <FlashMessageRender className="mb-4" />
        <Form {...props} ref={ref}>
            <div className="spark-card p-8 shadow-spark-card">
                {children}
            </div>
        </Form>
    </div>
));
