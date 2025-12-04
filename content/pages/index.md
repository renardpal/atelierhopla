---
type: PageLayout
title: Accueil
colors: colors-a
backgroundImage:
  type: BackgroundImage
  url: /images/bg1.jpg
  backgroundSize: cover
  backgroundPosition: center
  backgroundRepeat: no-repeat
  opacity: 100

sections:
  # ================================
  #          HERO SECTION
  # ================================
  - elementId: ''
    colors: colors-f
    backgroundSize: full
    type: HeroSection

    # --- LOGO AU-DESSUS DU TITRE ---
    media:
      type: ImageBlock
      url: /images/logo_hopla.svg
      altText: Logo Atelier Hopla
      className: 'w-48 mx-auto'

    title: Atelier Hopla

    subtitle: >-
      Tirage de vos photographies et expositions en Bourgogne.

    styles:
      self:
        height: auto
        width: wide
        margin:
          - mt-0
          - mb-0
          - ml-0
          - mr-0
        padding:
          - pt-24
          - pb-24
          - pl-4
          - pr-4

        # --- SUPER IMPORTANT ---
        # Permet de placer le logo au-dessus du titre
        flexDirection: col
        textAlign: center

    actions: []

  # ================================
  #       FEATURED PROJECTS
  # ================================
  - colors: colors-f
    type: FeaturedProjectsSection
    elementId: ''
    showDate: false
    showDescription: true
    showFeaturedImage: true
    showReadMoreLink: true
    variant: variant-b
    projects:
      - content/pages/projects/argentique.md
      - content/pages/projects/fineart.md
      - content/pages/projects/facsimile.md
    styles:
      self:
        height: auto
        width: wide
        padding:
          - pt-24
          - pb-24
          - pl-4
          - pr-4
        textAlign: left
    subtitle: Services

  # ================================
  #         FEATURED POSTS
  # ================================
  - type: FeaturedPostsSection
    elementId: ''
    colors: colors-f
    variant: variant-d
    subtitle: Featured Posts
    showFeaturedImage: false
    actions:
      - type: Link
        label: See all posts
        url: /blog
    posts:
      - content/pages/blog/post-six.md
      - content/pages/blog/post-four.md
      - content/pages/blog/post-three.md
    showDate: true
    showExcerpt: true
    showReadMoreLink: true
    styles:
      self:
        height: auto
        width: narrow
        padding:
          - pt-28
          - pb-48
          - pl-4
          - pr-4
        textAlign: left

  # ================================
  #         CONTACT SECTION
  # ================================
  - type: ContactSection
    colors: colors-f
    backgroundSize: full
    title: 'Got an interesting project? Tell me more...💬'
    form:
      type: FormBlock
      elementId: sign-up-form
      fields:
        - name: firstName
          label: First Name
          hideLabel: true
          placeholder: First Name
          isRequired: true
          width: 1/2
          type: TextFormControl
        - name: lastName
          label: Last Name
          hideLabel: true
          placeholder: Last Name
          isRequired: false
          width: 1/2
          type: TextFormControl
        - name: email
          label: Email
          hideLabel: true
          placeholder: Email
          isRequired: true
          width: 1/2
          type: EmailFormControl
        - name: address
          label: Address
          hideLabel: true
          placeholder: Address
          isRequired: true
          width: 1/2
          type: TextFormControl
        - name: updatesConsent
          label: Sign me up to recieve updates
          isRequired: false
          width: full
          type: CheckboxFormControl
      submitLabel: 'Submit 🚀'
      styles:
        self:
          textAlign: center
    styles:
      self:
        height: auto
        width: narrow
        margin:
          - mt-0
          - mb-0
          - ml-0
          - mr-0
        padding:
          - pt-24
          - pb-24
          - pr-4
          - pl-4
        flexDirection: row
        textAlign: left
---
