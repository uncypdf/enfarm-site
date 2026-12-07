import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "파워락 | 자돈용 사료 프로그램",
  description: "파워락 밀크, 파워락 SP, 파워롱, 파워링크의 급여 구간과 포장 단위를 확인하세요.",
};

const feeds = [
  { name: "파워락 밀크", stage: "입붙이기용", age: "3일령부터 이유 전까지", description: "포유자돈이 젖을 먹는 동안 처음 사료를 접할 때 사용하는 대용유입니다.", pack: "10kg", price: "5,500원" },
  { name: "파워락 SP", stage: "1호", age: "3일령부터 35일령 전후까지", description: "포유기부터 이유 직후까지 급여할 수 있는 초기 자돈용 사료입니다.", pack: "20kg 또는 벌크", price: "2,400원" },
  { name: "파워롱", stage: "2호", age: "7일령 전후부터 55일령까지", description: "자돈이 곡물 사료에 적응하는 시기를 고려해 설계한 사료입니다.", pack: "20kg 또는 벌크", price: "870원" },
  { name: "파워링크", stage: "3호", age: "50일령부터 육성 전까지", description: "육성 단계로 넘어가기 전 급여하는 농장 맞춤형 자돈 사료입니다.", pack: "벌크 또는 톤백", price: "780원" },
];

export default function PowerlockPage() {
  return (
    <main className="bg-white text-[#0f3d2e]">
      <section className="bg-[#f1f5f1]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 md:grid-cols-2 md:py-20">
          <div>
            <Link href="/products" className="text-sm font-semibold underline underline-offset-4">제품안내</Link>
            <p className="mt-12 font-bold text-[#284f99]">자돈용 사료 프로그램</p>
            <h1 className="mt-3 text-6xl font-black md:text-8xl">파워락</h1>
            <h2 className="mt-7 text-2xl font-bold md:text-4xl">입붙이기부터 육성 전까지</h2>
            <p className="mt-5 max-w-lg text-lg leading-8 text-gray-700">자돈이 처음 사료를 접하는 포유기부터 이유 후 육성 전까지, 일령과 농장의 급여 방식에 따라 네 가지 제품 중 선택할 수 있습니다.</p>
          </div>
          <div className="rounded-3xl bg-white p-6"><Image src="/powerlock.png" alt="흰 포대에 파란 글씨와 자돈 그림이 인쇄된 파워락 대표 포장" width={1254} height={1254} priority className="mx-auto max-h-96 w-auto object-contain" /></div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-3xl font-black md:text-4xl">한눈에 보는 파워락 급여 프로그램</h2>
        <figure className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white p-2 md:p-6">
          <Image src="/powerlock-feeding.webp" width={1270} height={416} className="h-auto w-full" alt="포유자돈과 성장한 자돈 사진 위에 파워락 밀크, SP, 파워롱, 파워링크의 급여 구간을 화살표로 표시한 도표" />
          <figcaption className="mt-3 text-sm text-gray-600">파워락 제품별 급여 구간 · 엔팜 제품 안내서, 2016년 11월</figcaption>
        </figure>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {feeds.map(feed => <article key={feed.name} className="rounded-2xl border border-gray-200 p-6"><p className="font-bold text-[#325ca6]">{feed.stage}</p><h3 className="mt-2 text-2xl font-black">{feed.name}</h3><p className="mt-4 font-bold">{feed.age}</p><p className="mt-2 leading-7 text-gray-600">{feed.description}</p></article>)}
        </div>
        <p className="mt-5 text-sm leading-6 text-gray-600">급여 구간은 서로 겹칠 수 있으며, 실제 적용 시기는 농장의 사육 여건에 따라 조정할 수 있습니다.</p>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <h2 className="text-3xl font-black">분만과 이유 전후의 변화</h2>
        <p className="mt-3 leading-7 text-gray-600">엔팜의 아미노에프·코디팜 급여 자료에서 발췌한 개념도입니다. 분만 전후 모돈의 영양 요구와 자돈의 성장 시기별 항체 변화를 보여줍니다.</p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {[
            { src: "/powerlock-sow.webp", title: "모돈의 영양소 요구량과 사료 섭취량", alt: "분만 전후 영양소 요구량과 사료 급여량의 변화를 두 곡선으로 나타낸 아미노에프 개념도", width: 618 },
            { src: "/powerlock-piglet.webp", title: "자돈의 주령과 항체 변화", alt: "모체이행항체가 감소하고 자돈의 항체가 형성되는 시기를 보여주는 코디팜 개념도", width: 840 },
          ].map(chart => <figure key={chart.src} className="rounded-2xl border border-gray-200 p-4 md:p-6">
            <figcaption className="mb-4 text-lg font-bold">{chart.title}</figcaption>
            <Image src={chart.src} width={chart.width} height={358} alt={chart.alt} className="h-auto w-full" />
          </figure>)}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <h2 className="text-3xl font-black">가격 안내</h2>
        <p className="mt-3 text-gray-600">2026년 가격 안내입니다. 현재 공급 가격은 상담 시 확인해 주세요.</p>
        <table className="mt-6 w-full border-collapse text-left text-sm sm:text-base"><thead className="bg-[#edf3ef]"><tr>{["제품명", "포장 단위", "kg당 가격"].map(label => <th key={label} className="p-3">{label}</th>)}</tr></thead>
          <tbody>{feeds.map(feed => <tr key={feed.name} className="border-b border-gray-200"><th scope="row" className="p-3">{feed.name}</th><td className="p-3">{feed.pack}</td><td className="p-3">{feed.price}</td></tr>)}</tbody>
        </table>
        <p className="mt-4 text-sm text-gray-600">※ 제품 가격은 곡물 가격 변동과 운반 거리에 따라 변동될 수 있음.</p>
      </section>
      <section className="bg-[#0f3d2e] px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-black">우리 농장에는 어떤 파워락이 맞을까요?</h2>
        <p className="mx-auto mt-4 max-w-xl leading-7">자돈의 일령과 이유 시점, 현재 급여 중인 사료를 알려주시면 농장에 맞는 제품과 급여 구간을 안내해 드립니다.</p>
        <Link href="/branches" className="mt-7 inline-block rounded-xl bg-white px-6 py-3 font-bold text-[#0f3d2e]">파워락 급여 상담하기</Link>
      </section>
    </main>
  );
}
