import { useForm } from "react-hook-form";
import type { StepFormData } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMultiStepForm } from "@/hooks/use-multi-step-form";
import { useEffect } from "react";
import { Card, CardContent, CardHeader } from "./ui/card";
import ProgressSteps from "./progress-steps";

const MultiStepForm = () => {
  // Custom Hook
  const {
    currentStep, // Which step we're on (0, 1, or 2)
    formData, // Accumulated data from all steps
    isFirstStep, // Boolean - are we on step 0?
    isLastStep, // Boolean - are we on the final step?
    isSubmitted, // Boolean - has form been submitted?
    steps, // Array of step metadata (for progress indicator)
    goToNextStep, // Function to advance
    goToPreviousStep, // Function to go back
    updateFormData, // Function to save step data
    submitForm, // Function for final submission
    resetForm, // Function to start over
    getCurrentStepSchema, // Function returning current Zod schema
  } = useMultiStepForm();

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    setValue,
    reset,
  } = useForm<StepFormData>({
    resolver: zodResolver(getCurrentStepSchema()),
    mode: "onChange",
    defaultValues: formData,
  });
  useEffect(() => {
    reset(formData);
  }, [currentStep, formData, reset]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <ProgressSteps />
        </CardHeader>
        <CardContent className="space-y-6">
          <p>Card Content</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default MultiStepForm;
