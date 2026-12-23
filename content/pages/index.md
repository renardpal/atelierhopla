---
type: PageLayout
title: Accueil
metaTitle: Hopla Lab - Laboratoire de tirage photo en Bourgogne
metaDescription: >-
  Hopla Lab, laboratoire de tirage photo en Bourgogne : tirage argentique, impression Fine Art et fac-similé.
backgroundImage:
  type: BackgroundImage
  url: /images/bg1.jpg
sections:
  - type: HeroSection
    media:
      type: ImageBlock
      url: /images/logo_hopla.svg
      altText: Logo Hopla Lab
      className: 'w-48 mx-auto'
    title: Hopla Lab
    subtitle: >-
      Tirage de vos photographies et expositions en Bourgogne.
    styles:
      self:
        padding: ['pt-24', 'pb-12', 'pl-4', 'pr-4']
        flexDirection: col
        textAlign: center

  - type: FeaturedItemsSection
    subtitle: Tirages
    columns: 3
    spacingX: 48
    spacingY: 64
    items:
      - type: FeaturedItem
        title: Argentique
        text: |
          - Développement noir et blanc
          - Tirages traditionnels sur agrandisseur
          - Ajustements sur mesure : contraste, densités, masquages
          - Conseil sur le papier, le format et le rendu
        actions:
          - type: Button
            style: secondary
            icon: arrowUpRight
            showIcon: true
            altText: 'Voir la page Argentique'
            url: /tirages/argentique
      - type: FeaturedItem
        title: Fine Art
        text: |
          - Impression pigmentaire haute qualité
          - Papiers beaux-arts : mat, baryté, texturé
          - Gestion précise des couleurs
          - Contrôle qualité et finitions
        actions:
          - type: Button
            style: secondary
            icon: arrowUpRight
            showIcon: true
            altText: 'Voir la page Fine Art'
            url: /tirages/fine-art
      - type: FeaturedItem
        title: Fac-similé
        text: |
          - Reproduction fidèle d’œuvres, de dessins, d’archives et de livres anciens
          - Couleurs neutres, haute définition, respect des textures
          - Pour les musées, les galeries et les éditeurs
        actions:
          - type: Button
            style: secondary
            icon: arrowUpRight
            showIcon: true
            altText: 'Voir la page Fac-similé'
            url: /tirages/fac-simile

  - type: MediaGallerySection
    title: Réalisations
    columns: 3
    aspectRatio: '3:2'
    showCaption: true
    images:
      - type: ImageBlock
        url: /images/provisoire/paysage.svg
        altText: Photo à venir
        caption: 'Photo à venir'
      - type: ImageBlock
        url: /images/provisoire/paysage.svg
        altText: Photo à venir
        caption: 'Photo à venir'
      - type: ImageBlock
        url: /images/provisoire/paysage.svg
        altText: Photo à venir
        caption: 'Photo à venir'

  - type: TextSection
    variant: variant-b
    title: Le labo
    text: |
      Tristan Happel est le tireur d’Hopla Lab. Il travaille à Marmeaux, dans l’Yonne.

      *[Texte provisoire : deux ou trois phrases sur sa façon de travailler.]*

      [Découvrir le labo](/le-labo/)

  - type: CtaSection
    title: Un tirage, une exposition ?
    text: Décrivez votre projet, nous revenons vers vous avec un devis.
    actions:
      - type: Button
        label: Nous écrire
        url: /contact
    styles:
      self:
        padding: ['pt-16', 'pb-24', 'pl-4', 'pr-4']
---
