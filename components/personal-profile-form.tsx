"use client"

import { useState, useEffect } from "react"
import { useApp } from "@/lib/contexts/app-context"
import { translations } from "@/lib/translations"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

interface ProfileData {
  employmentStatus: "employed" | "unemployed" | "selfEmployed" | ""
  incomeFrequency: "daily" | "monthly" | ""
  homeOwnership: "owner" | "renter" | ""
  isFamilyHead: boolean
  familyMembers: number
  healthConditions: string
  monthlyBills: string
  monthlyLoans: string
  monthlyRent: string
  additionalNotes: string
}

export function PersonalProfileForm() {
  const { language, theme } = useApp()
  const t = translations[language]
  const isRTL = language === "fa"

  const [isEditing, setIsEditing] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [profile, setProfile] = useState<ProfileData>({
    employmentStatus: "",
    incomeFrequency: "",
    homeOwnership: "",
    isFamilyHead: false,
    familyMembers: 1,
    healthConditions: "",
    monthlyBills: "",
    monthlyLoans: "",
    monthlyRent: "",
    additionalNotes: "",
  })

  // Load profile from localStorage
  useEffect(() => {
    const savedProfile = localStorage.getItem("komoney_user_profile")
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile))
    } else {
      setIsEditing(true)
    }
  }, [])

  const handleSave = () => {
    localStorage.setItem("komoney_user_profile", JSON.stringify(profile))
    setIsEditing(false)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 3000)
  }

  const handleInputChange = (field: keyof ProfileData, value: any) => {
    setProfile((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-6">
      {/* Success Message */}
      {showSuccess && (
        <div className="bg-primary/10 border border-primary/20 text-primary px-4 py-3 rounded-lg flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className="font-medium">{t.profileSaved}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">{t.profileInformation}</h2>
          <p className="text-sm text-muted-foreground mt-1">{t.fillProfile}</p>
        </div>
        {!isEditing && (
          <Button onClick={() => setIsEditing(true)} variant="outline" className="gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
            {t.editProfile}
          </Button>
        )}
      </div>

      {/* Form Fields */}
      <Card className="bg-card/60 backdrop-blur-xl border-border/50 p-6 space-y-6">
        {/* Employment Status */}
        <div className="space-y-2">
          <Label className="text-foreground font-semibold">{t.employmentStatus}</Label>
          <div className="grid grid-cols-3 gap-3">
            {(["employed", "unemployed", "selfEmployed"] as const).map((status) => (
              <button
                key={status}
                disabled={!isEditing}
                onClick={() => handleInputChange("employmentStatus", status)}
                className={cn(
                  "p-4 rounded-lg border-2 transition-all text-sm font-medium",
                  profile.employmentStatus === status
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-muted/30 text-muted-foreground hover:border-primary/50",
                  !isEditing && "opacity-60 cursor-not-allowed",
                )}
              >
                {t[status]}
              </button>
            ))}
          </div>
        </div>

        {/* Income Frequency */}
        <div className="space-y-2">
          <Label className="text-foreground font-semibold">{t.incomeFrequency}</Label>
          <div className="grid grid-cols-2 gap-3">
            {(["daily", "monthly"] as const).map((freq) => (
              <button
                key={freq}
                disabled={!isEditing}
                onClick={() => handleInputChange("incomeFrequency", freq)}
                className={cn(
                  "p-4 rounded-lg border-2 transition-all text-sm font-medium",
                  profile.incomeFrequency === freq
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-muted/30 text-muted-foreground hover:border-primary/50",
                  !isEditing && "opacity-60 cursor-not-allowed",
                )}
              >
                {t[freq]}
              </button>
            ))}
          </div>
        </div>

        {/* Home Ownership */}
        <div className="space-y-2">
          <Label className="text-foreground font-semibold">{t.homeOwnership}</Label>
          <div className="grid grid-cols-2 gap-3">
            {(["owner", "renter"] as const).map((ownership) => (
              <button
                key={ownership}
                disabled={!isEditing}
                onClick={() => handleInputChange("homeOwnership", ownership)}
                className={cn(
                  "p-4 rounded-lg border-2 transition-all text-sm font-medium",
                  profile.homeOwnership === ownership
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-muted/30 text-muted-foreground hover:border-primary/50",
                  !isEditing && "opacity-60 cursor-not-allowed",
                )}
              >
                {t[ownership]}
              </button>
            ))}
          </div>
        </div>

        {/* Monthly Rent (if renter) */}
        {profile.homeOwnership === "renter" && (
          <div className="space-y-2">
            <Label htmlFor="monthlyRent" className="text-foreground font-semibold">
              {t.monthlyRent}
            </Label>
            <Input
              id="monthlyRent"
              type="number"
              disabled={!isEditing}
              value={profile.monthlyRent}
              onChange={(e) => handleInputChange("monthlyRent", e.target.value)}
              placeholder="0"
              className="text-right"
              dir={isRTL ? "rtl" : "ltr"}
            />
          </div>
        )}

        {/* Family Head */}
        <div className="space-y-2">
          <Label className="text-foreground font-semibold">{t.familyHead}</Label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: true, label: t.yes },
              { value: false, label: t.no },
            ].map((option) => (
              <button
                key={option.value.toString()}
                disabled={!isEditing}
                onClick={() => handleInputChange("isFamilyHead", option.value)}
                className={cn(
                  "p-4 rounded-lg border-2 transition-all text-sm font-medium",
                  profile.isFamilyHead === option.value
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border bg-muted/30 text-muted-foreground hover:border-primary/50",
                  !isEditing && "opacity-60 cursor-not-allowed",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Family Members */}
        <div className="space-y-2">
          <Label htmlFor="familyMembers" className="text-foreground font-semibold">
            {t.familyMembers}
          </Label>
          <Input
            id="familyMembers"
            type="number"
            min="1"
            disabled={!isEditing}
            value={profile.familyMembers}
            onChange={(e) => handleInputChange("familyMembers", Number.parseInt(e.target.value) || 1)}
            className="text-right"
            dir={isRTL ? "rtl" : "ltr"}
          />
        </div>

        {/* Health Conditions */}
        <div className="space-y-2">
          <Label htmlFor="healthConditions" className="text-foreground font-semibold">
            {t.healthConditions}
          </Label>
          <p className="text-xs text-muted-foreground">{t.healthConditionsDesc}</p>
          <Textarea
            id="healthConditions"
            disabled={!isEditing}
            value={profile.healthConditions}
            onChange={(e) => handleInputChange("healthConditions", e.target.value)}
            placeholder={isRTL ? "توضیحات..." : "Details..."}
            rows={3}
            className={cn(isRTL && "text-right")}
            dir={isRTL ? "rtl" : "ltr"}
          />
        </div>

        {/* Monthly Bills */}
        <div className="space-y-2">
          <Label className="text-foreground font-semibold">{t.monthlyBills}</Label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="monthlyBills" className="text-sm text-muted-foreground">
                {t.billsAmount}
              </Label>
              <Input
                id="monthlyBills"
                type="number"
                disabled={!isEditing}
                value={profile.monthlyBills}
                onChange={(e) => handleInputChange("monthlyBills", e.target.value)}
                placeholder="0"
                className="text-right"
                dir={isRTL ? "rtl" : "ltr"}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="monthlyLoans" className="text-sm text-muted-foreground">
                {t.loansAmount}
              </Label>
              <Input
                id="monthlyLoans"
                type="number"
                disabled={!isEditing}
                value={profile.monthlyLoans}
                onChange={(e) => handleInputChange("monthlyLoans", e.target.value)}
                placeholder="0"
                className="text-right"
                dir={isRTL ? "rtl" : "ltr"}
              />
            </div>
          </div>
        </div>

        {/* Additional Notes */}
        <div className="space-y-2">
          <Label htmlFor="additionalNotes" className="text-foreground font-semibold">
            {t.additionalNotes}
          </Label>
          <Textarea
            id="additionalNotes"
            disabled={!isEditing}
            value={profile.additionalNotes}
            onChange={(e) => handleInputChange("additionalNotes", e.target.value)}
            placeholder={t.notesPlaceholder}
            rows={4}
            className={cn(isRTL && "text-right")}
            dir={isRTL ? "rtl" : "ltr"}
          />
        </div>
      </Card>

      {/* Save Button */}
      {isEditing && (
        <div className="flex items-center gap-3">
          <Button onClick={handleSave} className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {t.saveProfile}
          </Button>
          <Button
            onClick={() => {
              const savedProfile = localStorage.getItem("komoney_user_profile")
              if (savedProfile) {
                setProfile(JSON.parse(savedProfile))
                setIsEditing(false)
              }
            }}
            variant="outline"
          >
            {t.cancel}
          </Button>
        </div>
      )}
    </div>
  )
}
