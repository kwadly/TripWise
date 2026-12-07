import { Link } from "expo-router";
import { Text } from "react-native";
import FormField from "@/components/ui/FormField";
import PrimaryButton from "@/components/ui/PrimaryButton";
import AuthShell from "@/features/lamees-auth/components/AuthShell";
import { useAuthForm } from "@/features/lamees-auth/hooks/useAuthForm";

export default function LoginScreen() {
  const { values, set, errors, formError, loading, submit } = useAuthForm("login");

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to see your trips and guides."
      footer={
        <Text className="text-[14px] text-ink/70">
          New to TripWise?{" "}
          <Link href="/sign-up" replace className="font-bold text-ink">
            Create an account
          </Link>
        </Text>
      }
    >
      <FormField label="Email" value={values.email} onChangeText={set("email")} error={errors.email} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" autoComplete="email" />
      <FormField label="Password" value={values.password} onChangeText={set("password")} error={errors.password} placeholder="At least 6 characters" secureTextEntry onSubmitEditing={submit} />
      {formError && <Text className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{formError}</Text>}
      <PrimaryButton label="Log in" onPress={submit} loading={loading} className="mt-2" />
    </AuthShell>
  );
}
