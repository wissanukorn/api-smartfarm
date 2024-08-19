import Head from "next/head";
import Image from "next/image";
import { Inter } from "next/font/google";
import styles from "@/styles/Home.module.css";
import config from "@/config";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <>
      <Head>
        <title>{config.appName}</title>
        <meta name="description" content={config.appName} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        
      </Head>
      <main className={`${styles.main} ${inter.className}`}>

          <div>
          <b>{config.appName}</b>     
          </div>

      </main>
    </>
  );
}
