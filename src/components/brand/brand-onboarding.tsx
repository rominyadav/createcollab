"use client";

import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";

import { useUser } from "@clerk/nextjs";
import { useMutation, useQuery } from "convex/react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

import { api } from "../../../convex/_generated/api";
import BrandStep1BasicInfo from "./onboarding/brand-step1-basic-info";
import BrandStep2SocialMedia from "./onboarding/brand-step2-social-media";
import BrandStep3Documents from "./onboarding/brand-step3-documents";
import BrandStep4AdminUsers from "./onboarding/brand-step4-admin-users";

export interface BrandOnboardingData {
  // Step 1: Basic Info
  companyName: string;
  industry: string;
  email: string;
  phone: string;
  website: string;
  description: string;
  founded: string;
  employees: string;
  revenue: string;

  // Step 2: Social Media & Location
  socialMedia: {
    facebook: { connected: boolean; accountName?: string };
    instagram: { connected: boolean; accountName?: string };
    twitter: { connected: boolean; accountName?: string };
    linkedin: { connected: boolean; accountName?: string };
  };
  location: {
    address: string;
    city: string;
    country: string;
    province: string;
  };

  // Step 3: Documents
  documents: {
    panNumber: string;
    vatNumber: string;
    companyRegistration: string;
    registrationNumber: string;
  };

  // Step 4: Admin Users
  adminUsers: Array<{
    userId: string;
    role: string;
    phone: string;
    isPrimary: boolean;
  }>;
}

export default function BrandOnboarding({ step }: { step?: number }) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = React.useState(step ?? 1);
  const methods = useForm<BrandOnboardingData>({
    defaultValues: {
      companyName: "",
      industry: "",
      email: "",
      phone: "",
      website: "",
      description: "",
      founded: "",
      employees: "",
      revenue: "",
      socialMedia: {
        facebook: { connected: false },
        instagram: { connected: false },
        twitter: { connected: false },
        linkedin: { connected: false },
      },
      location: {
        address: "",
        city: "",
        country: "",
        province: "",
      },
      documents: {
        panNumber: "",
        vatNumber: "",
        companyRegistration: "",
        registrationNumber: "",
      },
      adminUsers: [],
    },
    mode: "onTouched",
  });
  const { setValue, getValues } = methods;

  const getProgressValue = () => {
    switch (currentStep) {
      case 1:
        return 0;
      case 2:
        return 25;
      case 3:
        return 50;
      case 4:
        return 75;
      default:
        return 0;
    }
  };

  const handleNext = () => {
    if (typeof step === 'number') {
      // In step-based routing, navigate to the next step route
      const nextStep = step + 1;
      let nextPath = '';
      switch (nextStep) {
        case 2:
          nextPath = '/brand/onboarding/brand-presence'; break;
        case 3:
          nextPath = '/brand/onboarding/brand-documents'; break;
        case 4:
          nextPath = '/brand/onboarding/admin-users'; break;
        default:
          nextPath = '/brands'; break;
      }
      router.push(nextPath);
    } else {
      if (currentStep < 4) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handleBack = () => {
    if (typeof step === 'number') {
      // In step-based routing, navigate to the previous step route
      const prevStep = step - 1;
      let prevPath = '';
      switch (prevStep) {
        case 1:
          prevPath = '/brand/onboarding/brand-info'; break;
        case 2:
          prevPath = '/brand/onboarding/brand-presence'; break;
        case 3:
          prevPath = '/brand/onboarding/brand-documents'; break;
        default:
          prevPath = '/brands'; break;
      }
      router.push(prevPath);
    } else {
      if (currentStep > 1) {
        setCurrentStep(currentStep - 1);
      }
    }
  };

  const handleFinishLater = () => {
    router.push("/brands");
  };

  const { user } = useUser();
  const createBrand = useMutation(api.brands.createBrand);
  const convexUser = useQuery(
    api.users.getUserByClerkId,
    user?.id ? { clerkId: user.id } : "skip"
  );

  // Pre-fill current user as primary admin
  useEffect(() => {
    if (user && convexUser && getValues("adminUsers").length === 0) {
      setValue("adminUsers", [
        {
          userId: convexUser._id,
          role: "",
          phone: "",
          isPrimary: true,
        },
      ]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, convexUser]);

  const onSubmit = async (data: BrandOnboardingData) => {
    if (!user || !convexUser) return;
    try {
      const brandId = await createBrand({
        clerkId: user.id,
        companyName: data.companyName,
        industry: data.industry,
        email: data.email,
        phone: data.phone,
        website: data.website || undefined,
        description: data.description || undefined,
        founded: data.founded || undefined,
        employees: data.employees || undefined,
        revenue: data.revenue || undefined,
        socialMedia: data.socialMedia,
        location: data.location,
        documents: data.documents,
        // adminUsers removed, backend sets it
      });
      router.push(`/brand/${brandId}/${convexUser._id}`);
    } catch (error) {
      console.error("Error creating brand:", error);
    }
  };

  // Use step prop if provided, otherwise use local state
  const stepToShow = typeof step === 'number' ? step : currentStep;
  return (
    <FormProvider {...methods}>
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-4">
        <Card className="w-full max-w-2xl">
          <CardHeader className="text-center">
            <CardTitle className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-2xl font-bold text-transparent">
              Brand Onboarding
            </CardTitle>
            <p className="text-muted-foreground">
              Step {stepToShow} of 4 - Set up your brand profile
            </p>
            <div className="mt-4">
              <Progress value={getProgressValue()} className="h-3" />
            </div>
          </CardHeader>
          <CardContent>
            {stepToShow === 1 && (
              <BrandStep1BasicInfo
                onNext={handleNext}
                onFinishLater={handleFinishLater}
              />
            )}
            {stepToShow === 2 && (
              <BrandStep2SocialMedia
                onNext={handleNext}
                onBack={handleBack}
              />
            )}
            {stepToShow === 3 && (
              <BrandStep3Documents
                onNext={handleNext}
                onBack={handleBack}
              />
            )}
            {stepToShow === 4 && (
              <BrandStep4AdminUsers
                onSubmit={methods.handleSubmit(onSubmit)}
                onBack={handleBack}
              />
            )}
          </CardContent>
        </Card>
      </div>
    </FormProvider>
  );
}
