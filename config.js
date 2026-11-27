// Thong tin CONG KHAI (app client SPA khong co secret)
window.IMAGEGUARD_CONFIG = {
  cognitoDomain: "https://imageguard-925273580891.auth.us-east-1.amazoncognito.com",
  clientId: "2cmh6osah7dod3r9d3501kdsrg",
  redirectUri: window.location.origin.includes("vercel.app")
    ? "https://imageguard-web.vercel.app/"
    : "https://d1726d6l9yiqcj.cloudfront.net/",
  apiUrl: "https://64n6m0s4rl.execute-api.us-east-1.amazonaws.com",
};
