// Draculakostyme på utvikleren i halloweenmodus, tegnet av Codex ut fra bildet av ham og sjekket mot tegningen.
// Alt er i samme 300 × 300-rute som bildet. To lag:
// - DraculaCollar ligger bak tegningen: den høye kragen som rammer inn hodet, og kappa med rødt fôr som henger bak ham
//   over stolryggen. Innsiden av tegningen er gjennomsiktig, så laget er klippet med en maske (public/cape-mask.png)
//   som bare slipper det gjennom på bakgrunnen og stolryggen, aldri inni ham.
// - DraculaCloak ligger oppå tegningen: kappa over skulderen med rød, brettet kant, halsbindet og medaljongen.
const BLACK = '#141414';
const RED = '#b91c1c';
const FOLD = '#454545';

export function DraculaCollar() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        maskImage: `url(${import.meta.env.BASE_URL}cape-mask.png)`,
        WebkitMaskImage: `url(${import.meta.env.BASE_URL}cape-mask.png)`,
        maskSize: '100% 100%',
        WebkitMaskSize: '100% 100%',
      }}
    >
      <svg viewBox="0 0 300 300" className="h-full w-full">
        <g stroke="#000" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
          {/* Kappa som brer seg ut bak skuldrene og over stolryggen */}
          <path fill={BLACK} d="M165 84 C184 79 208 79 224 86 C234 99 235 126 231 155 L187 155 L180 104 Z" />
          {/* Høy krage, fremre flik foran ansiktet */}
          <path fill={BLACK} d="M163 88 C149 81 138 65 133 38 C148 44 160 57 172 78 L180 85 Z" />
          <path fill={RED} d="M160 82 C150 73 143 60 138 45 C150 53 159 65 167 79 L172 84 Z" />
          {/* Høy krage, bakre flik bak hodet */}
          <path fill={BLACK} d="M175 84 C181 62 190 42 202 24 C205 48 201 72 190 90 Z" />
          <path fill={RED} d="M180 81 C185 64 191 48 199 34 C199 55 195 73 187 85 Z" />
          {/* Rødt fôr som synes bak armen */}
          <path fill={RED} d="M202 92 C215 90 224 94 228 103 C231 120 229 139 226 151 L211 151 C215 131 212 107 202 92 Z" />
          {/* Folder i stoffet */}
          <path fill="none" stroke={FOLD} strokeWidth="1.2" d="M219 99 C225 112 224 132 221 145 M232 111 C233 126 231 142 229 150" />
        </g>
      </svg>
    </div>
  );
}

export function DraculaCloak() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 300 300"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <g stroke="#000" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
        {/* Halsbind i elfenben under skjegget */}
        <path fill="#f5f0df" d="M163 86 L171 90 L179 85 L182 90 L174 97 L170 110 L164 98 L160 91 Z" />
        <path fill="#f5f0df" d="M167 91 L172 89 L176 93 L172 97 L168 96 Z" />
        <path fill="none" stroke={FOLD} strokeWidth="1" d="M169 98 L170 105 M174 98 L172 104" />
        {/* Kappa over skulderen, som faller ned ved siden av armen */}
        <path fill={BLACK} d="M180 85 C190 82 200 86 206 94 C214 107 216 132 223 154 L201 154 C207 134 208 114 199 101 L193 103 L180 88 Z" />
        {/* Rød, brettet kant */}
        <path fill={RED} d="M183 87 C192 85 200 91 204 100 C211 115 212 135 207 153 L202 153 C207 134 207 115 199 101 L193 102 Z" />
        {/* Folder i kappa */}
        <path fill="none" stroke={FOLD} strokeWidth="1.1" d="M204 95 C213 110 214 134 219 150 M209 116 C212 129 212 142 213 150" />
        <path fill="none" strokeWidth="1.1" d="M188 87 L197 94 M216 143 L219 152" />
        {/* Gullkjede og medaljong */}
        <path fill="none" strokeWidth="2.3" d="M160 87 Q164 98 171 102 Q179 97 183 88" />
        <path fill="none" stroke="#d4a017" strokeWidth="1.2" d="M160 87 Q164 98 171 102 Q179 97 183 88" />
        <circle cx="171" cy="104" r="4.5" fill="#d4a017" strokeWidth="1.2" />
        <circle cx="171" cy="104" r="2.7" fill={RED} strokeWidth="1" />
      </g>
    </svg>
  );
}
