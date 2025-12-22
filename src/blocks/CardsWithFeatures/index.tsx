import CardsWithFeatures from '@/blocks/CardsWithFeatures/CardsWithFeatures'
import { CtasRenderer } from '@/components/ctas'
import { CtaSwitcher } from '@/features/ctaSwitcher'
import type { CardsWithFeaturesBlock, Page } from '@/payload-types'
import { getPayloadMediaUrl } from '@/utilities/getMediaUrl'

export const CardsWithFeaturesMapper = (block: CardsWithFeaturesBlock) => {
  return (
    <>
      <CardsWithFeatures
        headline={block.headline}
        subheadline={block.subheadline || ''}
        description={block.description || ''}
        cards={
          block.cards.map((card) => ({
            title: card.title,
            imageSrc: getPayloadMediaUrl(card.image) || '',
            features: card.features.map((f) => f.text) || [],
          })) || []
        }
      />
      <div className="mt-4 flex justify-center items-center w-full gap-4">
        <CtasRenderer ctas={block.ctas} CtaSwitcher={CtaSwitcher} />
      </div>
    </>
  )
}
