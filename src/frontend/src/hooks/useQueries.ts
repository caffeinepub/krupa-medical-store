import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalBlob } from "../backend";
import type { Medicine } from "../backend.d";
import { useActor } from "./useActor";

// ─── Sample fallback medicines (shown when backend returns empty) ───
export const SAMPLE_MEDICINES: Medicine[] = [
  {
    id: BigInt(1),
    name: "Paracetamol 500mg",
    description:
      "Effective pain relief and fever reducer. Suitable for adults and children above 12 years.",
    category: "Tablets",
    price: 18,
    stock: BigInt(150),
    imageUrl:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop",
  },
  {
    id: BigInt(2),
    name: "Amoxicillin 250mg",
    description:
      "Broad-spectrum antibiotic for bacterial infections. Prescription required.",
    category: "Tablets",
    price: 85,
    stock: BigInt(80),
    imageUrl:
      "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop",
  },
  {
    id: BigInt(3),
    name: "Cetirizine 10mg",
    description:
      "Fast-acting antihistamine for allergy relief, hay fever, and skin rashes.",
    category: "Tablets",
    price: 35,
    stock: BigInt(200),
    imageUrl:
      "https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&h=300&fit=crop",
  },
  {
    id: BigInt(4),
    name: "Benadryl Cough Syrup",
    description:
      "Relieves dry and wet cough with soothing action. 100ml bottle.",
    category: "Syrups",
    price: 95,
    stock: BigInt(60),
    imageUrl:
      "https://images.unsplash.com/photo-1559181567-c3190ca9d222?w=400&h=300&fit=crop",
  },
  {
    id: BigInt(5),
    name: "Vitamin C 1000mg",
    description:
      "High-potency Vitamin C for immune support, antioxidant protection, and skin health.",
    category: "Vitamins",
    price: 250,
    stock: BigInt(120),
    imageUrl:
      "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=400&h=300&fit=crop",
  },
  {
    id: BigInt(6),
    name: "Dettol Antiseptic Liquid",
    description:
      "Multi-purpose antiseptic and disinfectant. Kills 99.9% of germs. 500ml.",
    category: "First Aid",
    price: 180,
    stock: BigInt(90),
    imageUrl:
      "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=400&h=300&fit=crop",
  },
  {
    id: BigInt(7),
    name: "Cetaphil Gentle Cleanser",
    description:
      "Dermatologist recommended gentle skin cleanser for sensitive skin. 250ml.",
    category: "Skincare",
    price: 420,
    stock: BigInt(45),
    imageUrl:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=300&fit=crop",
  },
  {
    id: BigInt(8),
    name: "Vitamin D3 60000 IU",
    description:
      "Weekly Vitamin D3 supplement sachet for bone health and immunity.",
    category: "Vitamins",
    price: 120,
    stock: BigInt(0),
    imageUrl:
      "https://images.unsplash.com/photo-1616671276441-2f2c277b8bf6?w=400&h=300&fit=crop",
  },
  {
    id: BigInt(9),
    name: "Oral Rehydration Salt",
    description:
      "Electrolyte replenishment powder for dehydration due to diarrhea. Pack of 10 sachets.",
    category: "Syrups",
    price: 65,
    stock: BigInt(300),
    imageUrl:
      "https://images.unsplash.com/photo-1563213126-a4273aed2016?w=400&h=300&fit=crop",
  },
  {
    id: BigInt(10),
    name: "Band-Aid Adhesive Bandages",
    description:
      "Flexible fabric bandages for wound protection. Pack of 30 pieces, assorted sizes.",
    category: "First Aid",
    price: 110,
    stock: BigInt(175),
    imageUrl:
      "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&h=300&fit=crop",
  },
  {
    id: BigInt(11),
    name: "Himalaya Neem Face Wash",
    description:
      "Natural neem-based face wash for acne-prone skin. 100ml. Dermatologically tested.",
    category: "Skincare",
    price: 165,
    stock: BigInt(55),
    imageUrl:
      "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400&h=300&fit=crop",
  },
  {
    id: BigInt(12),
    name: "Omeprazole 20mg",
    description:
      "Proton pump inhibitor for acid reflux, heartburn, and gastric ulcers treatment.",
    category: "Tablets",
    price: 95,
    stock: BigInt(110),
    imageUrl:
      "https://images.unsplash.com/photo-1576671081837-49000212a370?w=400&h=300&fit=crop",
  },
];

// ─── Medicines Queries ───────────────────────────────────────
export function useGetMedicines() {
  const { actor, isFetching } = useActor();
  return useQuery<Medicine[]>({
    queryKey: ["medicines"],
    queryFn: async () => {
      if (!actor) return SAMPLE_MEDICINES;
      const result = await actor.getMedicines();
      return result.length === 0 ? SAMPLE_MEDICINES : result;
    },
    enabled: !isFetching,
    staleTime: 30_000,
  });
}

export function useSearchMedicines(keyword: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Medicine[]>({
    queryKey: ["medicines", "search", keyword],
    queryFn: async () => {
      if (!actor) {
        const kw = keyword.toLowerCase();
        return SAMPLE_MEDICINES.filter(
          (m) =>
            m.name.toLowerCase().includes(kw) ||
            m.description.toLowerCase().includes(kw) ||
            m.category.toLowerCase().includes(kw),
        );
      }
      const result = await actor.searchMedicines(keyword);
      if (result.length === 0) {
        const kw = keyword.toLowerCase();
        return SAMPLE_MEDICINES.filter(
          (m) =>
            m.name.toLowerCase().includes(kw) ||
            m.description.toLowerCase().includes(kw) ||
            m.category.toLowerCase().includes(kw),
        );
      }
      return result;
    },
    enabled: !isFetching && keyword.trim().length > 0,
    staleTime: 10_000,
  });
}

// ─── Prescription Upload Mutation ────────────────────────────
export function useAddPrescription() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      patientName,
      fileBytes,
    }: {
      patientName: string;
      fileBytes: Uint8Array<ArrayBuffer>;
    }) => {
      if (!actor) throw new Error("Not connected to backend");
      const blob = ExternalBlob.fromBytes(fileBytes);
      return await actor.addPrescription(patientName, blob);
    },
  });
}

// ─── Contact Message Mutation ─────────────────────────────────
export function useSubmitContactMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      email,
      message,
    }: {
      name: string;
      email: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Not connected to backend");
      return await actor.submitContactMessage(name, email, message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contactMessages"] });
    },
  });
}
