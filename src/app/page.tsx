import GridMakerEx1 from "@bento-box/components/GridMaker/gridMaker.component";

export default function Home() {
  return (
    <main className="w-[100dvw] h-[100dvh] flex flex-col">
      <div className="flex-1 overflow-auto">
        <GridMakerEx1 />
      </div>
    </main>
  );
}
