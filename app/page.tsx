import Image from "next/image";
import Link from "next/link";

export default function Page() {
  return (
    <section>
      <figure className="w-[280px] max-w-full lg:mt-5 mt-0 lg:mb-5 mb-10 mx-auto sm:float-right sm:ml-8 sm:mb-8">
        <Image
          src="/profilepic.png"
          alt="Pushpa Kumar Balan at Sugarloaf Mountain, Rio de Janeiro"
          className="rounded-lg bg-gray-100 block"
          width={280}
          height={210}
          priority
        />
        <figcaption className="mt-2 text-center text-xs text-neutral-500 dark:text-neutral-400">
          Sugarloaf Mountain, Rio de Janeiro, Brazil
        </figcaption>
      </figure>
      <h1 className="mb-8 text-2xl font-medium">Pushpa Kumar Balan</h1>
      <div className="prose prose-neutral dark:prose-invert">
        <p>
          I’m currently a research engineer at University of Missouri.
        </p>

        <p>
          My research focuses on robotics, reinforcement learning, and
          computer vision: building agents that perceive, reason, and act in
          the physical world, and that are efficient to train and reliable to
          deploy.
        </p>

        <p>
          This builds on my work with multimodal models (vision, language, and
          speech) and generative AI, where I focus on inference, optimization,
          and scalability. I’m also interested in representation learning,
          causal reasoning, and trustworthy, interpretable AI systems.
        </p>

        <p>
          My research has been supported by the Tinker Research Grant from
          Thinking Machines and the Cohere Labs Catalyst Grant. I serve as an
          Area Chair for ICASSP 2026 and review for AAAI, IEEE Transactions on
          Medical Imaging, and workshops at NeurIPS, ICML, and ICLR. See{" "}
          <Link href="/awards">awards</Link> and{" "}
          <Link href="/services">services</Link> for the full lists.
        </p>
      </div>
    </section>
  );
}
