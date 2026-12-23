import { assetUrl } from '@/utils/asset-url';

export default function ImageBlock(props) {
    const { elementId, className, url, altText = '' } = props;
    if (!url) {
        return null;
    }

    return <img id={elementId || null} className={className} src={assetUrl(url)} alt={altText} loading="lazy" />;
}
