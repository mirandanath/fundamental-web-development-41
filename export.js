// Export Named
export function Greeting() {
  //...
  console.log("Greeting");
}

export const URL = "jsonplaceholder.com";

//Export Default: Hanya boleh 1 kali per 1 file
export default function Profile() {
  console.log("Profile");
}
