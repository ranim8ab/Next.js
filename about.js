import Image from 'next/image';

export default function About() {
  return (
    <div>
      <h1>About Me</h1>

      <Image
        src="/images/profile.jpg"   // <- matches public/images/profile.jpg
        alt="Profile Picture"
        width={200}
        height={200}
      />

      <p>I am a web developer learning Next.js step by step.</p>
    </div>
  );
}
