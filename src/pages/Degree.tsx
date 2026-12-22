import btech from "../assets/degree/btech.jpg";
import degree1 from "../assets/degree/degree1.jpg";
import degree2 from "../assets/degree/degree2.jpg";
import Gallery from "../components/Gallery";

const degrees = [
  { title: "B.Tech, Computer Science & Engineering", image: btech },
  { title: "Secondary School Certificate", image: degree1 },
  { title: "Higher Secondary School Certificate", image: degree2 },
];

export default function Degree() {
  return <Gallery word="Degrees" items={degrees} width="max-w-3xl" />;
}
