/**
 * Where the Connect page form sends its submissions. This is the only place
 * to change when switching form services.
 *
 * Web3Forms: paste the access key it emails you (sign up at web3forms.com
 * with work@otbhouse.in). The key is meant to be public, so it is safe here.
 * Until a key is set, the form shows visitors the email address instead.
 */
export const formService = {
  endpoint: "https://api.web3forms.com/submit",
  accessKey: "",
};
