"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface BrandStep1Props {
  onNext: () => void;
  onFinishLater: () => void;
}

export default function BrandStep1BasicInfo({
  onNext,
  onFinishLater,
}: BrandStep1Props) {
  const industries = [
    "Technology",
    "Fashion",
    "Food & Beverage",
    "Health & Fitness",
    "Travel & Tourism",
    "Education",
    "Entertainment",
    "Finance",
    "Automotive",
    "Real Estate",
  ];

  const employeeSizes = [
    "1-10",
    "11-50",
    "51-100",
    "101-250",
    "251-500",
    "501-1000",
    "1000+",
  ];

  const revenueRanges = [
    "Under $100K",
    "$100K - $500K",
    "$500K - $1M",
    "$1M - $5M",
    "$5M - $10M",
    "$10M - $50M",
    "$50M+",
  ];

  return (
    <div className="animate-in fade-in-50 space-y-4 duration-300">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="companyName">Company Name *</Label>
          <Input id="companyName" placeholder="Enter company name" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="industry">Industry *</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select industry" />
            </SelectTrigger>
            <SelectContent>
              {industries.map((industry) => (
                <SelectItem key={industry} value={industry}>
                  {industry}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Business Email *</Label>
          <Input id="email" type="email" placeholder="contact@company.com" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number *</Label>
          <Input id="phone" placeholder="+977-1-4444444" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="website">Website</Label>
          <Input id="website" placeholder="https://www.company.com" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="founded">Founded Year *</Label>
          <Input id="founded" placeholder="2020" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="employees">Company Size *</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select size" />
            </SelectTrigger>
            <SelectContent>
              {employeeSizes.map((size) => (
                <SelectItem key={size} value={size}>
                  {size} employees
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="revenue">Annual Revenue *</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              {revenueRanges.map((range) => (
                <SelectItem key={range} value={range}>
                  {range}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Company Description *</Label>
        <Textarea
          id="description"
          placeholder="Describe your company and what you do..."
          rows={3}
          className="resize-none"
        />
      </div>

      <div className="flex gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          className="flex-1"
          onClick={onFinishLater}
        >
          Finish Later
        </Button>
        <Button type="button" className="flex-1" onClick={onNext}>
          Next
        </Button>
      </div>
    </div>
  );
}
