import { useState } from "react";

function Browser() {

  const [url, setUrl] = useState("https://www.google.com");

  const openPage = () => {

    let finalUrl = url;

    if (!url.startsWith("http")) {
      finalUrl = `https://${url}`;
    }

    document.getElementById("browser-frame").src = finalUrl;
  };

  return (
    <div>

      <div className="navbar">

        <input
          type="text"
          value={url}
          onChange={(e)=>setUrl(e.target.value)}
        />

        <button onClick={openPage}>
          Go
        </button>

      </div>

      <iframe
        id="browser-frame"
        title="browser"
        src={url}
        width="100%"
        height="900px"
      />

    </div>
  );
}

export default Browser;
