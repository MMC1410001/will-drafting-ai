'use client'
import BlogLayout from "@/components/BlogLayout/page";
import { useParams } from "next/navigation";

export default function Page() {
  const params = useParams();
  const id = (typeof params?.blogname === 'string' ? params.blogname : null) as '1' | '2' | '3' | '4' | '5' | '6' | null;
  return <BlogLayout id={id} />;
}