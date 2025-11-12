import { useForm } from "react-hook-form";
import type { StepFormData } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";

const MultiStepForm = () => {
  // Custom Hook

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    setValue,
    reset,
  } = useForm<StepFormData>({
    // resolver: zodResolver(getCurrentStepSchema()),
  });

  return <div>MultiStepForm</div>;
};

export default MultiStepForm;
