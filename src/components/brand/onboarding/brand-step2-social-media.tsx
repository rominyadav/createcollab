"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface BrandStep2Props {
  onNext: () => void;
  onBack: () => void;
}

const socialPlatforms = [
  {
    key: "facebook",
    name: "Facebook",
    color: "from-blue-600 to-blue-700",
    icon: "📘",
    description: "Connect your Facebook Business Page",
  },
  {
    key: "instagram",
    name: "Instagram",
    color: "from-pink-500 to-purple-600",
    icon: "📷",
    description: "Connect your Instagram Business Account",
  },
  {
    key: "twitter",
    name: "Twitter/X",
    color: "from-gray-800 to-gray-900",
    icon: "🐦",
    description: "Connect your Twitter Business Account",
  },
  {
    key: "linkedin",
    name: "LinkedIn",
    color: "from-blue-700 to-blue-800",
    icon: "💼",
    description: "Connect your LinkedIn Company Page",
  },
] as const;

function BrandStep2SocialMedia({ onNext, onBack }: BrandStep2Props) {
  const [socialConnections, setSocialConnections] = useState({
    facebook: { connected: false, accountName: "" },
    instagram: { connected: false, accountName: "" },
    twitter: { connected: false, accountName: "" },
    linkedin: { connected: false, accountName: "" },
  });

  const [location, setLocation] = useState({
    country: "",
    province: "",
    city: "",
    address: "",
  });

  const locationData = {
    Nepal: {
      "Koshi Province": ["Jhapa", "Ilam", "Panchthar"],
      "Bagmati Province": ["Kathmandu", "Lalitpur", "Bhaktapur"],
      "Gandaki Province": ["Kaski", "Syangja", "Parbat"],
    },
    India: {
      Maharashtra: ["Mumbai", "Pune", "Nagpur"],
      Delhi: ["New Delhi", "North Delhi", "South Delhi"],
    },
  };

  const countries = Object.keys(locationData);
  const provinces =
    location.country === "Nepal"
      ? Object.keys(locationData.Nepal)
      : location.country === "India"
        ? Object.keys(locationData.India)
        : [];

  const cities =
    location.country === "Nepal" && location.province
      ? locationData.Nepal[
          location.province as keyof typeof locationData.Nepal
        ] || []
      : location.country === "India" && location.province
        ? locationData.India[
            location.province as keyof typeof locationData.India
          ] || []
        : [];

  const handleSocialConnect = (platform: keyof typeof socialConnections) => {
    const mockAccountNames = {
      facebook: "@YourBrandPage",
      instagram: "@yourbrand",
      twitter: "@YourBrand",
      linkedin: "Your Company",
    };

    setSocialConnections((prev) => ({
      ...prev,
      [platform]: {
        connected: !prev[platform].connected,
        accountName: !prev[platform].connected
          ? mockAccountNames[platform]
          : "",
      },
    }));
  };

  const updateLocation = (field: keyof typeof location, value: string) => {
    setLocation((prev) => {
      const updated = { ...prev, [field]: value };

      // Reset dependent fields when country or province changes
      if (field === "country") {
        updated.province = "";
        updated.city = "";
      } else if (field === "province") {
        updated.city = "";
      }

      return updated;
    });
  };

  const connectedCount = Object.values(socialConnections).filter(
    (platform) => platform.connected
  ).length;

  return (
    <div className="animate-in fade-in-50 space-y-6 duration-300">
      {/* Social Media Section */}
      <div className="space-y-4">
        <div className="text-center">
          <Label className="text-base font-medium">Connect Social Media</Label>
          <p className="text-muted-foreground mt-1 text-sm">
            Connect your brand&apos;s social media accounts via OAuth (optional)
          </p>
        </div>

        <div className="grid gap-3">
          {socialPlatforms.map((platform) => {
            const isConnected = socialConnections[platform.key].connected;
            const accountName = socialConnections[platform.key].accountName;

            return (
              <Card
                key={platform.key}
                className={`transition-all duration-200 hover:shadow-md ${isConnected ? "border-green-200 bg-green-50" : ""}`}
              >
                <CardContent className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-10 w-10 rounded-full bg-gradient-to-r ${platform.color} flex items-center justify-center text-lg text-white`}
                    >
                      {platform.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-medium">{platform.name}</h3>
                      <p className="text-muted-foreground text-xs">
                        {isConnected
                          ? `Connected as ${accountName}`
                          : platform.description}
                      </p>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant={isConnected ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleSocialConnect(platform.key)}
                    className={`text-xs ${isConnected ? "bg-green-600 hover:bg-green-700" : ""}`}
                  >
                    {isConnected ? "Connected" : "Connect"}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {connectedCount > 0 && (
          <div className="rounded-md border border-green-200 bg-green-50 p-3 text-center">
            <p className="text-sm font-medium text-green-700">
              Great! You&apos;ve connected {connectedCount} social media account
              {connectedCount > 1 ? "s" : ""}
            </p>
          </div>
        )}
      </div>

      {/* Location Section */}
      <div className="space-y-4">
        <Label className="text-base font-medium">Business Location *</Label>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="country">Country *</Label>
            <Select
              value={location.country}
              onValueChange={(value) => updateLocation("country", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select country" />
              </SelectTrigger>
              <SelectContent>
                {countries.map((country) => (
                  <SelectItem key={country} value={country}>
                    {country}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {location.country && (
            <div className="space-y-2">
              <Label htmlFor="province">
                {location.country === "Nepal" ? "Province" : "State"} *
              </Label>
              <Select
                value={location.province}
                onValueChange={(value) => updateLocation("province", value)}
              >
                <SelectTrigger>
                  <SelectValue
                    placeholder={`Select ${location.country === "Nepal" ? "province" : "state"}`}
                  />
                </SelectTrigger>
                <SelectContent>
                  {provinces.map((province) => (
                    <SelectItem key={province} value={province}>
                      {province}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {location.province && (
            <div className="space-y-2">
              <Label htmlFor="city">City *</Label>
              <Select
                value={location.city}
                onValueChange={(value) => updateLocation("city", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select city" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="address">Street Address *</Label>
            <Input
              id="address"
              placeholder="123 Business Street"
              value={location.address}
              onChange={(e) => updateLocation("address", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          className="flex-1"
          onClick={onBack}
        >
          Back
        </Button>
        <Button type="button" className="flex-1" onClick={onNext}>
          Next
        </Button>
      </div>
    </div>
  );
}

export default BrandStep2SocialMedia;
