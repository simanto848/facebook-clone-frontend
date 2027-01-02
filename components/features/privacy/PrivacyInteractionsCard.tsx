"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent, Select, Switch } from "@/components/ui";

export function PrivacyInteractionsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Sharing &amp; Interactions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <Select
          label="Who can comment on your public posts?"
          defaultValue="everyone"
          options={[
            { label: "Everyone", value: "everyone" },
            { label: "Connections Only", value: "friends" },
            { label: "Only Me", value: "private" },
          ]}
        />
        <Switch
          label="Allow Story Resharing"
          description="Permit other developers to reshare your public stories to their timeline."
        />
      </CardContent>
    </Card>
  );
}
