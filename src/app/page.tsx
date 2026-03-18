import GridMakerEx1 from "@bento-box/components/GridMaker/gridMaker.component";
import Header from "@bento-box/components/Header/header.component";

export default function Home() {
  return (
    <main className="w-[100dvw] h-[100dvh] flex flex-col">
      {/*<Header />*/}
      <div className="flex-1 overflow-auto">
        <GridMakerEx1 />
      </div>
    </main>
  );
}
