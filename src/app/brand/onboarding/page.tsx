"use client";

import { redirect } from "next/navigation";
import { useEffect } from "react";

import { assignBrandRole } from "@/features/auth/actions/update-role";

export default function BrandOnboardingPage() {
  useEffect(() => {
    assignBrandRole();
  }, []);

  redirect("/brand/onboarding/step-1");
}
