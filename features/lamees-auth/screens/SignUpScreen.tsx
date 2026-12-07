import { Link } from "expo-router";
import { Text } from "react-native";
import FormField from "@/components/ui/FormField";
import PrimaryButton from "@/components/ui/PrimaryButton";
import AuthShell from "@/features/lamees-auth/components/AuthShell";
import { useAuthForm } from "@/features/lamees-auth/hooks/useAuthForm";

export default function SignUpScreen() {
  const { values, set, errors, formError, notice, loading, submit } = useAuthForm("signup");

  return (
    <AuthShell
      title="Plan trips that feel like yours"
      subtitle="Create a free account to start planning."
      footer={
        <Text className="text-[14px] text-ink/70">
          Already have an account?{" "}
          <Link href="/login" replace className="font-bold text-ink">
            Log in
          </Link>
        </Text>
      }
    >
      <FormField label="Name" value={values.fullName} onChangeText={set("fullName")} error={errors.fullName} placeholder="Your name" autoComplete="name" />
      <FormField label="Email" value={values.email} onChangeText={set("email")} error={errors.email} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
      <FormField label="Password" value={values.password} onChangeText={set("password")} error={errors.password} placeholder="At least 6 characters" secureTextEntry />
      <FormField label="Confirm password" value={values.confirm} onChangeText={set("confirm")} error={errors.confirm} placeholder="Type it again" secureTextEntry onSubmitEditing={submit} />
      {formError && <Text className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{formError}</Text>}
      {notice && <Text className="mb-4 rounded-xl bg-pin/40 px-4 py-3 text-sm text-ink">{notice}</Text>}
      <PrimaryButton label="Create account" onPress={submit} loading={loading} className="mt-2" />
    </AuthShell>
  );
}
