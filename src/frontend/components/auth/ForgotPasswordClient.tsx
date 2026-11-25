"use client";

import { authApi } from "@/frontend/services";

import { useState } from "react";
import Link from "next/link";
import { Alert, Button, Form, Input } from "antd";
import AuthShell from "@/frontend/components/auth/AuthShell";
import { getApiErrorMessage } from "@/frontend/lib/apiClient";

export default function ForgotPasswordClient() {
  const [form] = Form.useForm<{ email: string }>();
  const [submitting, setSubmitting] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  async function onFinish(values: { email: string }) {
    setSubmitting(true);
    setFormError(null);
    try {
      await authApi.forgotPassword(values);
      setSentTo(values.email);
    } catch (error) {
      setFormError(getApiErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthShell
      title="Forgot Your Password?"
      subtitle="Enter your email address and we'll send you a link to reset your password."
      mode="forgot-password"
      footer={<Link href="/signup">Create Account</Link>}
    >
      {sentTo ? (
        <>
          <Alert
            type="success"
            showIcon
            title="Check your inbox"
            description={`If an account exists for ${sentTo}, a password reset link is on its way. The link expires in one hour.`}
          />
          <p style={{ marginTop: 20, color: "var(--text-soft)", fontSize: 13 }}>
            Can&apos;t find it? Check your spam folder or{" "}
            <button
              type="button"
              onClick={() => {
                setSentTo(null);
                form.resetFields();
              }}
              style={{
                border: 0,
                background: "none",
                padding: 0,
                color: "var(--brand)",
                cursor: "pointer",
                fontSize: 13,
              }}
            >
              try another email
            </button>
            .
          </p>
          <Button block size="large" href="/login" style={{ marginTop: 16 }}>
            Back to login
          </Button>
        </>
      ) : (
        <>
          {formError ? (
            <Alert type="error" showIcon title={formError} style={{ marginBottom: 18 }} />
          ) : null}
          <Form form={form} layout="vertical" onFinish={onFinish} requiredMark={false} size="large">
            <Form.Item
              name="email"
              label="Email Id"
              rules={[
                { required: true, message: "Enter your email address" },
                { type: "email", message: "Enter a valid email address" },
              ]}
            >
              <Input autoComplete="email" />
            </Form.Item>
            <Button type="primary" htmlType="submit" block size="large" loading={submitting}>
              Reset Password
            </Button>
          </Form>
        </>
      )}
    </AuthShell>
  );
}

