"use client";

import Link from "next/link";
import { Card, Button, Typography, Space } from "antd";

const { Title, Text } = Typography;

const pages = [
  {
    title: "Filter Users",
    desc: "Filter users modal",
    href: "/filter-users",
  },
  {
    title: "Product Filter",
    desc: "Product filter modal",
    href: "/product-filter",
  },
  {
    title: "Create Tag",
    desc: "Create new tag",
    href: "/create-tag",
  },
  {
    title: "Choose Tag",
    desc: "Choose tag modal",
    href: "/choose-tag",
  },
  {
    title: "Assign Personnel",
    desc: "Assign clerk",
    href: "/Assign-clerk",
  },
  {
    title: "Order Details",
    desc: "Order details modal",
    href: "/share",
  },
  {
    title: "Certified True Copy",
    desc: "CTC Dashboard",
    href: "/certified-true-copy",
  },
];

export default function Home() {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: 40,
        background: "#f5f5f5",
      }}
    >
      <Title>Frontend Machine Test</Title>

      <Text>
        Click any screen below to view the implementation.
      </Text>

      <Space
        wrap
        size={20}
        style={{
          marginTop: 30,
        }}
      >
        {pages.map((page) => (
          <Card
            key={page.href}
            style={{
              width: 280,
              borderRadius: 12,
            }}
          >
            <Title level={4}>{page.title}</Title>

            <Text type="secondary">{page.desc}</Text>

            <br />
            <br />

            <Link href={page.href}>
              <Button type="primary" block>
                Open Screen
              </Button>
            </Link>
          </Card>
        ))}
      </Space>
    </div>
  );
}