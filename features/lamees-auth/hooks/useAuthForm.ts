import { useState } from "react";
import { errorMessage } from "@/lib/errors";
import { hasErrors, validateAuth, type Errors } from "@/lib/validation";
import { signIn, signUp } from "@/services/authService";

type Field = "email" | "password" | "fullName" | "confirm";

export function useAuthForm(mode: "login" | "signup") {
  const [values, setValues] = useState<Record<Field, string>>({ email: "", password: "", fullName: "", confirm: "" });
  const [errors, setErrors] = useState<Errors<Field>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const set = (field: Field) => (text: string) => {
    setValues((v) => ({ ...v, [field]: text }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  async function submit() {
    const found = validateAuth(values, mode);
    setErrors(found);
    setFormError(null);
    if (hasErrors(found)) return;
    setLoading(true);
    try {
      if (mode === "login") await signIn(values.email, values.password);
      else if ((await signUp(values.email, values.password, values.fullName)).needsConfirmation)
        setNotice("Check your inbox to confirm your email, then log in.");
    } catch (e) {
      setFormError(errorMessage(e));
    } finally {
      setLoading(false);
    }
  }

  return { values, set, errors, formError, notice, loading, submit };
}
