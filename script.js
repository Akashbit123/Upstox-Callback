(function () {
  const appScheme = "astrafi://upstox-callback";
  const params = new URLSearchParams(window.location.search);
  const code = params.get("code");
  const error = params.get("error");
  const errorDescription = params.get("error_description");

  const title = document.getElementById("title");
  const statusCard = document.getElementById("statusCard");
  const spinner = document.getElementById("spinner");
  const statusTitle = document.getElementById("statusTitle");
  const statusCopy = document.getElementById("statusCopy");
  const openAppButton = document.getElementById("openAppButton");
  const hint = document.getElementById("hint");

  function setState(type, heading, copy, symbol) {
    statusCard.classList.add(type);
    spinner.classList.add(type);
    spinner.textContent = symbol;
    statusTitle.textContent = heading;
    statusCopy.textContent = copy;
  }

  function buildAppURL() {
    const appParams = new URLSearchParams();

    if (code) {
      appParams.set("code", code);
    }

    if (error) {
      appParams.set("error", error);
    }

    if (errorDescription) {
      appParams.set("error_description", errorDescription);
    }

    return `${appScheme}?${appParams.toString()}`;
  }

  if (!code && !error) {
    title.textContent = "Missing Upstox response";
    setState(
      "error",
      "No authorization code was found",
      "Start the connection again from the AstraFi app.",
      "!"
    );
    hint.textContent = "This page only works after Upstox redirects here.";
    return;
  }

  const appURL = buildAppURL();
  openAppButton.hidden = false;
  openAppButton.addEventListener("click", function () {
    window.location.href = appURL;
  });

  if (error) {
    title.textContent = "Upstox connection stopped";
    setState(
      "error",
      "Authentication was not completed",
      errorDescription || "Return to AstraFi and try connecting again.",
      "!"
    );
  } else {
    setState(
      "success",
      "Upstox approved the connection",
      "Returning you to AstraFi now.",
      "✓"
    );
  }

  window.setTimeout(function () {
    window.location.href = appURL;
  }, 700);
})();
