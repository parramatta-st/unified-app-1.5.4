
export type PronounSet = 'she/her'|'he/him'|'they/them'|'';

function pick(pronouns: PronounSet) {
  switch (pronouns) {
    case 'she/her': return { they:'she', them:'her', their:'her', is:'is', has:'has', does:'does' };
    case 'he/him':  return { they:'he',  them:'him', their:'his', is:'is', has:'has', does:'does' };
    case 'they/them': return { they:'they', them:'them', their:'their', is:'are', has:'have', does:'do' };
    default: return { they:'they', them:'them', their:'their', is:'is', has:'has', does:'does' }; // default singular
  }
}

export function applyTokens(template: string, params: {
  name?: string; topic?: string; year?: string; tutor?: string; subject?: string; lesson?: string;
  pronouns?: PronounSet;
}) {
  const p = pick(params.pronouns || '');
  const caps = (s:string) => s.charAt(0).toUpperCase()+s.slice(1);
  const map: Record<string,string> = {
    name: params.name || '',
    topic: params.topic || '',
    subject: params.subject || '',
    lesson: params.lesson || '',
    year: params.year || '',
    tutor: params.tutor || '',
    they: p.they, them:p.them, their:p.their,
    They: caps(p.they), Them: caps(p.them), Their: caps(p.their),
    is_are: p.is, has_have: p.has, does_do: p.does,
  };
  return template.replace(/\{([A-Za-z_]+)\}/g, (_, key) => (map[key] ?? ''));
}

export function defaultClosing(campusName?:string) {
  return `\n\nKind regards,\n${campusName || 'Success Tutoring Parramatta'}\nIf you have any queries, feel free to contact us on 0401 051 838.`;
}
