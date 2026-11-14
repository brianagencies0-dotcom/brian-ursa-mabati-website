import { whatsappLink } from "../../data/companyInfo";

const WhatsAppButton = ({
  children = "Chat with Brian",
  className = "",
}) => {
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
};

export default WhatsAppButton;