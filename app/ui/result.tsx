import { CassetteKind } from "../lib/definitions";
import { calcRange, CalcInputNull } from "../lib/calc";

type ResultProps = {
  type: CassetteKind;
  input: CalcInputNull | null;
};

export default function Result({ input, type }: ResultProps) {
  if (!input) {
    return null;
  }

  const range = calcRange(type, input);

  if (!range) {
    return null;
  }

  const { Xmin, Xmax } = range;

  return (
    <>
    <h1 className="font-bold text-xl ml-3">Результат</h1>
    <div className="bg-white my-2 rounded-lg w-full text-center flex flex-col justify-start  pt-1">
        <p>Просчитанный диапазон</p>
        <div className="rounded-md text-gray-600 text-3xl font-bold content-center">
          <p>{Xmin} - {Xmax}</p>
        </div>
      </div>
      </>
  );
}