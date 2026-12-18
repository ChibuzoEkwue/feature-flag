import { redirect } from "next/navigation";

const HomePage = async () => {
  redirect("/signup");
  return <></>;
};

export default HomePage;
