import { useTranslation } from "react-i18next";
function Footer() {
  const { t } = useTranslation();
  return (
    <footer>
      <p>© {new Date().getFullYear()} SmartCrop Disease Detection. All rights reserved. {t("footer")}</p>
    </footer>
  );
}

export default Footer;
