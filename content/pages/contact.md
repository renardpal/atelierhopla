---
type: PageLayout
title: Contact
metaTitle: Contacter le labo photo, Avallon et Bourgogne - Hopla Lab
metaDescription: >-
  Parlez de votre projet à Hopla Lab, laboratoire de tirage photo en Bourgogne : tirage argentique, impression
  Fine Art, fac-similé ou exposition. Rendez-vous au 06 85 26 59 25.
backgroundImage:
  type: BackgroundImage
  url: /images/bg1.jpg
sections:
  - type: HeroSection
    title: Contact
    subtitle: >-
      Parlez-nous de votre projet.
    styles:
      self:
        width: narrow
        padding: ['pt-16', 'pb-4', 'pl-4', 'pr-4']
  - type: ContactSection
    text: |
      Le bouton prépare un email dans votre messagerie. Pour les fichiers lourds, collez un lien de téléchargement dans le message.
    form:
      type: FormBlock
      elementId: contact
      fields:
        - type: TextFormControl
          name: prenom
          label: Prénom
          hideLabel: true
          placeholder: Prénom
          isRequired: true
          width: 1/2
        - type: TextFormControl
          name: nom
          label: Nom
          hideLabel: true
          placeholder: Nom
          width: 1/2
        - type: EmailFormControl
          name: email
          label: Email
          hideLabel: true
          placeholder: Email
          isRequired: true
          width: 1/2
        - type: SelectFormControl
          name: tirage
          label: Type de tirage
          hideLabel: true
          defaultValue: Type de tirage
          options: [Argentique, Fine Art, Fac-similé, Je ne sais pas encore]
          width: 1/2
        - type: TextareaFormControl
          name: message
          label: Message
          hideLabel: true
          placeholder: Format, nombre de tirages, date souhaitée…
          isRequired: true
          width: full
      submitLabel: Préparer l’email
      recipient: contact@hoplalab.fr
      subject: Demande de tirage
      confirmation: >-
        Votre message est prêt dans votre messagerie, il reste à l’envoyer. Si rien ne s’est ouvert,
        écrivez-nous à [contact@hoplalab.fr](mailto:contact@hoplalab.fr).
    styles:
      self:
        width: narrow
        padding: ['pt-4', 'pb-24', 'pl-4', 'pr-4']
---
