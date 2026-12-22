import aws from "../assets/certificate/aws-cloud-practitioner.jpg";
import certificate1 from "../assets/certificate/certificate1.jpg";
import certificate2 from "../assets/certificate/certificate2.jpg";
import Gallery from "../components/Gallery";

const certificates = [
  { title: "AWS Certified Cloud Practitioner", image: aws },
  { title: "Certificate 1", image: certificate1 },
  { title: "Certificate 2", image: certificate2 },
];

export default function Certificates() {
  return (
    <Gallery word="Certificates" items={certificates} width="max-w-[1200px]" />
  );
}
