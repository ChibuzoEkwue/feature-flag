"use client";
import React from 'react'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const SignUpDisabled = () => {
  return (
    <Card className="w-125">
      <CardHeader>
        <CardTitle>We&apos;re not accepting new signups</CardTitle>
        <CardDescription>
          New accounts are paused for now. Existing accounts are unaffected.
          Please check back later.
        </CardDescription>
      </CardHeader>
    </Card>
  );
}

