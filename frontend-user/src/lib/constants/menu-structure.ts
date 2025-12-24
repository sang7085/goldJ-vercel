import { url } from "inspector";

// 메뉴 구조 (ID와 URL만 관리, 텍스트는 로케일에서)
export const menuStructure: any[] = [
  {
    id: 'about',
    url: '/about/clinic',
    depth2: [
      {
        url: "/about/clinic",
        depth3: [
          { id: 'clinic', url: '/about/clinic' },
          { id: 'doctors', url: '/about/doctors' },
          { id: 'interior', url: '/about/interior' },
          { id: 'equipment', url: '/about/equipment' },
          { id: 'location', url: '/about/location' },
          { id: 'academicPress', url: '/about/academic-press' },
        ]
      }
    ],
  },
  {
    id: 'lifting',
    url: '/lifting/signature/scan-ulthera',
    depth2: [
      {
        id: 'signature',
        url: '/lifting/signature/scan-ulthera',
        depth3: [
          { id: 'scanUlthera', url: '/lifting/signature/scan-ulthera' },
          { id: 'thermageFlx', url: '/lifting/signature/thermage-flx' },
          { id: 'tiverook', url: '/lifting/signature/tiverook' },
          { id: 'tuneverook', url: '/lifting/signature/tuneverook' },
        ],
      },
      {
        id: 'standard',
        url: '/lifting/standard/titanium',
        depth3: [
          { id: 'titanium', url: '/lifting/standard/titanium' },
          { id: 'tuneface', url: '/lifting/standard/tuneface' },
          { id: 'inmode', url: '/lifting/standard/inmode' },
          { id: 'linearz', url: '/lifting/standard/linearz' },
          { id: 'oligio', url: '/lifting/standard/oligio' },
          { id: 'revinas', url: '/lifting/standard/revinas' },
        ],
      },
    ],
  },
  {
    id: 'filler',
    url: '/filler/signature/touchup-kiss',
    depth2: [
      {
        id: 'signature',
        url: '/filler/signature/touchup-kiss',
        depth3: [
          { id: 'touchupKiss', url: '/filler/signature/touchup-kiss' },
          { id: 'brightEyes', url: '/filler/signature/bright-eyes' },
          { id: 'customForehead', url: '/filler/signature/custom-forehead' },
        ],
      },
      {
        id: 'standard',
        url: '/filler/standard',
        depth3: [
          { id: 'lip', url: '/filler/standard/lip' },
          { id: 'eye', url: '/filler/standard/eye' },
          { id: 'ear', url: '/filler/standard/ear' },
          { id: 'neck', url: '/filler/standard/neck' },
        ],
      },
    ],
  },
  {
    id: 'ageReset',
    url: '/age-reset/signature/balance-lifting',
    depth2: [
      {
        id: 'signature',
        url: '/age-reset/signature/balance-lifting',
        depth3: [
          { id: 'balanceLifting', url: '/age-reset/signature/balance-lifting' },
          { id: 'glowFitEyes', url: '/age-reset/signature/glow-fit-eyes' },
          { id: 'balancedSmile', url: '/age-reset/signature/balanced-smile' },
        ],
      },
      {
        id: 'standard',
        url: '/age-reset/standard/gj-collagen-center',
        depth3: [
          { id: 'gjCollagenCenter', url: '/age-reset/standard/gj-collagen-center' },
          { id: 'radiesse', url: '/age-reset/standard/radiesse' },
          { id: 'sculptra', url: '/age-reset/standard/sculptra' },
          { id: 'juvelook', url: '/age-reset/standard/juvelook' },
          { id: 'cellAntiAging', url: '/age-reset/standard/cell-anti-aging' },
          { id: 'elravieRe2o', url: '/age-reset/standard/elravie-re2o' },
        ],
      },
    ],
  },
  {
    id: 'skin',
    url: '/skin/signature/triple-glow',
    depth2: [
      {
        id: 'signature',
        url: '/skin/signature/triple-glow',
        depth3: [
          { id: 'tripleGlow', url: '/skin/signature/triple-glow' },
          { id: 'hydraFacial', url: '/skin/signature/hydra-facial' },
          { id: 'geneoX', url: '/skin/signature/geneo-x' },
          { id: 'omnivore', url: '/skin/signature/omnivore' },
        ],
      },
      {
        id: 'standard',
        url: '/skin/standard/custom-skin-clinic',
        depth3: [
          { id: 'customSkinClinic', url: '/skin/standard/custom-skin-clinic' },
          { id: 'acneScars', url: '/skin/standard/acne-scars' },
          { id: 'customSkinbooster', url: '/skin/standard/custom-skinbooster' },
        ],
      },
    ],
  },
  {
    id: 'goldCut',
    url: '/gold-cut/premium',
    depth2: [
      {
        url: '/gold-cut/premium',
        depth3: [
          {
            id: 'premium',
            url: '/gold-cut/premium',
          }
        ]
      },
    ],
  },
  // {
  //   id: 'mens',
  //   url: '/mens',
  //   depth2: [
  //     {
  //       url: "/mens/filler",
  //       depth3: [
  //         {
  //           id: 'filler',
  //           url: '/mens/filler',
  //         },
  //         {
  //           id: 'lifting',
  //           url: '/mens/lifting',
  //         },
  //       ]
  //     }
  //   ],
  // },
  {
    id: 'column',
    url: '/column',
  },
  {
    id: 'promotion',
    url: '/promotion',
  },
  {
    id: 'review',
    url: '/review',
  },
];
