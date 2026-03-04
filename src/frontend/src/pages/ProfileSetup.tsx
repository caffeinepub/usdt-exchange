import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, UserCircle } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSaveCallerUserProfile } from "../hooks/useQueries";

export default function ProfileSetup() {
  const [name, setName] = useState("");
  const [upiId, setUpiId] = useState("");
  const saveProfile = useSaveCallerUserProfile();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !upiId.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    try {
      await saveProfile.mutateAsync({
        name: name.trim(),
        upiId: upiId.trim(),
        usdtBalance: 0,
        inrBalance: 0,
      });
      toast.success("Profile saved successfully!");
    } catch {
      toast.error("Failed to save profile. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md"
      >
        <div className="glass border border-border rounded-2xl p-8 card-glow-gold">
          <div className="flex items-center justify-center w-16 h-16 rounded-full gradient-gold mx-auto mb-6">
            <UserCircle className="h-8 w-8 text-background" />
          </div>

          <h1 className="font-display text-2xl font-bold text-center text-foreground mb-2">
            Complete Your Profile
          </h1>
          <p className="text-muted-foreground text-center text-sm mb-8">
            Set up your account to start trading USDT
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground font-medium">
                Full Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Rahul Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                data-ocid="profile.name_input"
                className="bg-muted border-border focus:border-gold h-11"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="upi" className="text-foreground font-medium">
                UPI ID
              </Label>
              <Input
                id="upi"
                type="text"
                placeholder="yourname@paytm"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                data-ocid="profile.upi_input"
                className="bg-muted border-border focus:border-gold h-11 font-mono"
                required
              />
              <p className="text-xs text-muted-foreground">
                INR withdrawals will be sent to this UPI ID
              </p>
            </div>

            <Button
              type="submit"
              disabled={saveProfile.isPending}
              data-ocid="profile.save_button"
              className="w-full gradient-gold text-background font-semibold h-11 hover:opacity-90 transition-opacity"
            >
              {saveProfile.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving Profile...
                </>
              ) : (
                "Save & Continue"
              )}
            </Button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
