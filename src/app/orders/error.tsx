"use client"

import { Button, Empty } from "antd"

export default function OrdersError({ reset }: { reset: ()=> void }){
    return (
        <div className="container-page" style={{ padding: "30px 24px 56px" }}>
            <Empty description="Something went wrong loading your orders."></Empty>
            <Button type="primary" onClick={reset} style={{ marginTop: 16 }}>
                Try again
            </Button>
        </div>
    )
}