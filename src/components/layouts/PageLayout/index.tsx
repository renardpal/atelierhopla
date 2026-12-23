import { DynamicComponent } from '@/components/components-registry';
import { PageProps } from '@/types';
import BaseLayout from '../BaseLayout';

export default function PageLayout(props: PageProps) {
    const { sections = [] } = props;

    return (
        <BaseLayout {...props}>
            {sections.map((section, index) => (
                <DynamicComponent key={index} {...section} />
            ))}
        </BaseLayout>
    );
}
