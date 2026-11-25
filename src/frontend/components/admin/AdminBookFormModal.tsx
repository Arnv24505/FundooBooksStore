"use client";


import { useEffect } from "react";
import { App, Button, Form, Input, InputNumber, Modal } from "antd";
import { getApiErrorMessage, getFieldErrors } from "@/frontend/lib/apiClient";
import { useCreateAdminBook, useUpdateAdminBook } from "@/frontend/hooks/admin";
import type { AdminBookPayload } from "@/frontend/hooks/admin";
import type { Book } from "@/frontend/types";

export type BookFormValues = {
  title: string;
  authors: string;
  subjects?: string;
  languages?: string;
  price: number;
  originalPrice?: number | null;
  stock: number;
  publisher?: string;
  binding?: string;
  isbn?: string;
  coverImage?: string;
  description?: string;
};

export function splitList(value: string | undefined): string[] {
  return (value ?? "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

export default function AdminBookFormModal({
  open,
  book,
  onClose,
}: {
  open: boolean;
  book?: Book | null;
  onClose: () => void;
}) {
  const [form] = Form.useForm<BookFormValues>();
  const { message } = App.useApp();
  const createBook = useCreateAdminBook();
  const updateBook = useUpdateAdminBook();
  const saving = createBook.isPending || updateBook.isPending;

  useEffect(() => {
    if (!open) return;
    form.resetFields();
    if (book) {
      form.setFieldsValue({
        title: book.title,
        authors: book.authors.map((author) => author.name).join(", "),
        subjects: book.subjects.join(", "),
        languages: (book.languages.length ? book.languages : ["en"]).join(", "),
        price: Number(book.price ?? 0),
        originalPrice: book.originalPrice ?? null,
        stock: book.stock ?? 0,
        publisher: book.publisher,
        binding: book.binding,
        isbn: book.isbn,
        coverImage: book.coverImage,
        description: book.description,
      });
    } else {
      form.setFieldsValue({ languages: "en", stock: 0, price: 199 });
    }
  }, [open, book, form]);

  async function onFinish(values: BookFormValues) {
    const authors = splitList(values.authors);
    if (authors.length === 0) {
      form.setFields([{ name: "authors", errors: ["Add at least one author"] }]);
      return;
    }

    const payload: AdminBookPayload = {
      title: values.title.trim(),
      authors: authors.map((name) => ({ name })),
      subjects: splitList(values.subjects),
      languages: splitList(values.languages).length ? splitList(values.languages) : ["en"],
      price: Number(values.price),
      originalPrice: values.originalPrice ? Number(values.originalPrice) : undefined,
      stock: Number(values.stock ?? 0),
      publisher: values.publisher?.trim() || undefined,
      binding: values.binding?.trim() || undefined,
      isbn: values.isbn?.trim() || undefined,
      coverImage: values.coverImage?.trim() || undefined,
      description: values.description?.trim() || undefined,
    };

    try {
      if (book) {
        await updateBook.mutateAsync({ id: book._id, payload });
        message.success("Book updated");
      } else {
        await createBook.mutateAsync(payload);
        message.success("Book added to the catalogue");
      }
      onClose();
    } catch (error) {
      const fields = getFieldErrors(error);
      if (Object.keys(fields).length > 0) {
        form.setFields(
          Object.entries(fields).map(([name, msg]) => ({
            name: name as keyof BookFormValues,
            errors: [msg],
          }))
        );
      }
      message.error(getApiErrorMessage(error));
    }
  }

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width={720}
      destroyOnHidden
      title={book ? "Edit book" : "Add book"}
    >
      <Form form={form} layout="vertical" onFinish={onFinish} requiredMark={false}>
        <Form.Item
          name="title"
          label="Title"
          rules={[{ required: true, message: "Enter the book title" }]}
        >
          <Input placeholder="e.g. Pride and Prejudice" maxLength={300} />
        </Form.Item>

        <div className="address-grid">
          <Form.Item
            name="authors"
            label="Authors (comma separated)"
            rules={[{ required: true, message: "Add at least one author" }]}
          >
            <Input placeholder="Jane Austen" />
          </Form.Item>
          <Form.Item name="subjects" label="Subjects / categories (comma separated)">
            <Input placeholder="Fiction, Romance" />
          </Form.Item>
        </div>

        <div className="address-grid">
          <Form.Item
            name="price"
            label="Selling price (₹)"
            rules={[{ required: true, message: "Enter the price" }]}
          >
            <InputNumber min={0} max={1_000_000} precision={0} style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item name="originalPrice" label="List price (₹, optional)">
            <InputNumber min={0} max={1_000_000} precision={0} style={{ width: "100%" }} />
          </Form.Item>
        </div>

        <div className="address-grid">
          <Form.Item
            name="stock"
            label="Stock on hand"
            rules={[{ required: true, message: "Enter the stock count" }]}
          >
            <InputNumber min={0} max={100_000} precision={0} style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item name="languages" label="Languages (comma separated)">
            <Input placeholder="en" />
          </Form.Item>
        </div>

        <div className="address-grid">
          <Form.Item name="publisher" label="Publisher">
            <Input placeholder="Project Gutenberg" maxLength={120} />
          </Form.Item>
          <Form.Item name="binding" label="Binding">
            <Input placeholder="Paperback" maxLength={40} />
          </Form.Item>
        </div>

        <div className="address-grid">
          <Form.Item name="isbn" label="ISBN">
            <Input placeholder="9780000000000" maxLength={20} />
          </Form.Item>
          <Form.Item
            name="coverImage"
            label="Cover image URL"
            rules={[{ type: "url", message: "Enter a valid URL" }]}
          >
            <Input placeholder="https://www.gutenberg.org/..." />
          </Form.Item>
        </div>

        <Form.Item name="description" label="Description">
          <Input.TextArea rows={4} maxLength={5000} showCount />
        </Form.Item>

        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="primary" htmlType="submit" loading={saving}>
            {book ? "Save changes" : "Add book"}
          </Button>
        </div>
      </Form>
    </Modal>
  );
}

export function getBookFormValues(book: Book): BookFormValues {
  return {
    title: book.title,
    authors: book.authors.map((author) => author.name).join(", "),
    subjects: book.subjects.join(", "),
    languages: (book.languages.length ? book.languages : ["en"]).join(", "),
    price: Number(book.price ?? 0),
    originalPrice: book.originalPrice ?? null,
    stock: book.stock ?? 0,
    publisher: book.publisher,
    binding: book.binding,
    isbn: book.isbn,
    coverImage: book.coverImage,
    description: book.description,
  };
}

export function toPayload(values: BookFormValues): AdminBookPayload {
  const authors = splitList(values.authors);
  return {
    title: values.title.trim(),
    authors: authors.map((name) => ({ name })),
    subjects: splitList(values.subjects),
    languages: splitList(values.languages).length ? splitList(values.languages) : ["en"],
    price: Number(values.price),
    originalPrice: values.originalPrice ? Number(values.originalPrice) : undefined,
    stock: Number(values.stock ?? 0),
    publisher: values.publisher?.trim() || undefined,
    binding: values.binding?.trim() || undefined,
    isbn: values.isbn?.trim() || undefined,
    coverImage: values.coverImage?.trim() || undefined,
    description: values.description?.trim() || undefined,
  };
}

export function AdminBookForm({
  form,
  onFinish,
  onCancel,
  saving,
  submitLabel,
}: {
  form: import("antd").FormInstance<BookFormValues>;
  book: Book;
  onFinish: (values: BookFormValues) => void;
  onCancel: () => void;
  saving: boolean;
  submitLabel: string;
}) {
  return (
    <Form form={form} layout="vertical" onFinish={onFinish} requiredMark={false}>
      <div className="address-grid">
        <Form.Item name="title" label="Title" rules={[{ required: true, message: "Enter the book title" }]}>
          <Input maxLength={300} />
        </Form.Item>
        <Form.Item name="authors" label="Authors (comma separated)" rules={[{ required: true }]}>
          <Input placeholder="Jane Austen" />
        </Form.Item>
      </div>
      <div className="address-grid">
        <Form.Item name="subjects" label="Subjects / categories"><Input /></Form.Item>
        <Form.Item name="languages" label="Languages"><Input placeholder="en" /></Form.Item>
      </div>
      <div className="address-grid">
        <Form.Item name="price" label="Selling price (₹)" rules={[{ required: true }]}><InputNumber min={0} precision={0} style={{ width: "100%" }} /></Form.Item>
        <Form.Item name="originalPrice" label="List price (₹)"><InputNumber min={0} precision={0} style={{ width: "100%" }} /></Form.Item>
      </div>
      <div className="address-grid">
        <Form.Item name="stock" label="Stock"><InputNumber min={0} precision={0} style={{ width: "100%" }} /></Form.Item>
        <Form.Item name="publisher" label="Publisher"><Input /></Form.Item>
      </div>
      <div className="address-grid">
        <Form.Item name="binding" label="Binding"><Input /></Form.Item>
        <Form.Item name="isbn" label="ISBN"><Input /></Form.Item>
      </div>
      <Form.Item name="coverImage" label="Cover image URL"><Input /></Form.Item>
      <Form.Item name="description" label="Description"><Input.TextArea rows={4} /></Form.Item>
      <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
        <Button onClick={onCancel}>Cancel</Button>
        <Button type="primary" htmlType="submit" loading={saving}>{submitLabel}</Button>
      </div>
    </Form>
  );
}
