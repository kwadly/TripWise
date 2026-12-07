import { useState } from "react";
import { notify } from "@/components/ui/notify";
import { useUserId } from "@/hooks/useAuth";
import { useFetch } from "@/hooks/useFetch";
import { refresh } from "@/hooks/useRefreshStore";
import { errorMessage } from "@/lib/errors";
import type { VisitedCountry } from "@/lib/types";
import { addVisited, listVisited, removeVisited } from "@/services/visitedService";

export const useVisitedCountries = (userId: string | undefined) =>
    useFetch(() => listVisited(userId!), [userId], {
        enabled: !!userId,
        refreshOn: ["visited"]
    });

export function useMyVisitedCountries() {
    const visited = useVisitedCountries(useUserId());
    const [adding, setAdding] = useState<string>();
    const codes = new Set(visited.data?.map((c) => c.code));

    async function add(
        code: string,
        name: string,
        onAdded?: (c: VisitedCountry) => void
    ) {
        try {
            setAdding(name);
            const country = await addVisited(code, name);
            refresh("visited");
            onAdded?.(country);
        } catch (e) {
            notify("Couldn't add country", errorMessage(e));
        } finally {
            setAdding(undefined);
        }
    }

    async function remove(code: string) {
        try {
            await removeVisited(code);
            refresh("visited");
        } catch (e) {
            notify("Couldn't remove country", errorMessage(e));
        }
    }

    const toggle = (
        code: string,
        name: string,
        onAdded?: (c: VisitedCountry) => void
    ) =>
        codes.has(code) ? remove(code) : add(code, name, onAdded);

    return { visited, codes, toggle, adding };
}