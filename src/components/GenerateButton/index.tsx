import { useState } from "react";
import { apiG } from "../../services/api";
import { StyledButton } from "./style";

interface GenerateButtonProps {
  onGenerate: () => void;
}

export function GenerateButton({ onGenerate }: GenerateButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      await apiG.post("/students/generate", {});
      onGenerate();
    } catch (error) {
      console.error("Erro ao gerar alunos:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <StyledButton
      onClick={handleGenerate}
      disabled={loading}
      className="generate-btn"
    >
      {loading ? "Gerando..." : "Gerar 300 Alunos"}
    </StyledButton>
  );
}
