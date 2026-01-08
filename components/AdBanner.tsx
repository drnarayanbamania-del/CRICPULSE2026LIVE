import { useEffect } from "react";

const AdBanner: React.FC = () => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src =
      "https://p12442750.effectivecpmgate.com/f8c3d59390453fce7303b34dfe76ac/invoke.js";
    script.async = true;
    script.dataset.cfasync = "false";

    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="w-full flex justify-center py-4">
      <div
        id="container-f8c3d59390453fce7303b34dfe76ac"
        style={{ minHeight: "90px", width: "100%" }}
      ></div>
    </div>
  );
};

export default AdBanner;