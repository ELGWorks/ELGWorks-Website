import { NavigationBar } from "../../components/NavigationBar";
import { NotFound } from "../../components/NotFound";


export default function notFound() {
  return (
    <>
      <NavigationBar />
      <NotFound />
      <div>Page not found.</div>
    </>
  );
}
