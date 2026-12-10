import { LocalImage } from '@/components/LocalImage';
import { staticPath } from '@/lib/static-path';

export default function Hybl() {
  return (
    <>
      <LocalImage
        src={staticPath('/hugo-static/images/meme/hybl.jpg')}
        className="!inline h-24 align-middle"
        aria-hidden="true"
        alt=""
      />{' '}
      害，您瞧瞧，这儿不花园北路吗？
    </>
  );
}
