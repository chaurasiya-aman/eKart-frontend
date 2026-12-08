import { useNavigate } from "react-router-dom";
import AnimatedAIMascot from "@/components/AnimatedAIMascot";
import "@/utils/FloatingAIButton.css";

export default function FloatingAIButton() {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      className="fab-container"
      onClick={() => navigate("/chat-with-ai")}
      aria-label="Open eKart AI Assistant"
    >
      <span className="fab-tooltip">Hi! I'm your eKart AI Assistant</span>
      <AnimatedAIMascot />
    </button>
  );
}