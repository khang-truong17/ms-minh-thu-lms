/**
 * Real feedback messages sent to cô Thư, transcribed verbatim (owner choice 2026-12-10: keep wording, drop stickers/emoji).
 * Owner confirmed each sender agreed to publication with their name hidden (2026-12-10). Never publish the chat screenshots:
 * they show names and avatars. Quotes stay in Vietnamese on every locale (render with lang="vi"); names are replaced by "[con]".
 * Kept out of the i18n SCOPE on purpose: a translated quote would no longer be what the person wrote.
 */

export interface Testimonial {
  id: string;
  /** verbatim text; "…" marks a cut, "[con]" replaces a child's name */
  quote: string;
  /** a verbatim sentence from `quote`, shown large on the featured card */
  pull?: string;
  /** who said it, without a name */
  who: "Lời học viên" | "Lời phụ huynh";
  /** short context, e.g. how long they have studied */
  context?: string;
  consent: { publish: boolean; nameHidden: true; recordedOn: string };
}

const CONSENT = { publish: true, nameHidden: true, recordedOn: "2026-12-10" } as const;

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: "fb-2-nam",
    who: "Lời học viên",
    context: "Học cùng cô 2 năm",
    pull: "cô đi từ lúc em gần như không biết gì đến giờ có thể được 9, 10 điểm, em cũng bất ngờ lắm",
    quote:
      "hihi, học với cô được 2 năm rồi, trước kia em đã học qua khá nhiều thầy cô, nhưng em thấy cô là người dạy dễ hiểu, tận tâm và quan tâm học sinh nhất, cô đi từ lúc em gần như không biết gì đến giờ có thể được 9, 10 điểm, em cũng bất ngờ lắm =))), lúc mới học em còn hơi lo vì sợ không hiểu bài, mà học rồi mới thấy cô giảng dễ hiểu quá trời, dễ tiếp cận và dễ dàng khiến học sinh thích thú, em thích học với cô vì mỗi buổi học đều vui, không bị nhàm chán hay quá áp lực, cô cũng ít nghiêm khắc với học sinh, luôn tạo nhiều tiếng cười nên học rất thoải mái mà vẫn tiếp thu được nhiều kiến thức, hai cô trò mình nhiều lúc nhìn cứ tưởng dì cháu=)) cô thì siêu thân thiện, nói chuyện cũng rất gần gũi nên em cảm thấy thoải mái khi học với cô. Em thật sự rất cảm ơn cô vì trong 2 năm qua đã luôn kiên nhẫn, tận tâm và giúp em tiến bộ nhiều như vậy",
    consent: CONSENT,
  },
  {
    id: "fb-nhieu-nam",
    who: "Lời học viên",
    context: "Học cùng cô nhiều năm",
    quote:
      "Cô dạy dễ thương dù trò có quậy thì cô vẫn kiên nhẫn dạy tiếp, nếu mà trò không hiểu bài thì cô cũng kiên trì giảng tới khi nào trò hiểu thì thôi nhưng mà bình thường thì dễ tính chứ vào những kì thi thì cô khá nghiêm khắc, cô luôn đồng hành cùng học trò cho dù có tới 11, 12h đêm cô vẫn ráng chấm nói chung là nhờ cô mà em đã rinh được nhiều điểm 9 10 về tay",
    consent: CONSENT,
  },
  {
    id: "fb-ielts",
    who: "Lời học viên",
    context: "Lớp IELTS",
    quote:
      "Cô dạy nhiệt tình, vui vẻ giảng bài rõ ràng dễ hiểu quan tâm đến hs , Không khí trong lớp cũng thoải mái nên em cảm thấy dễ học và không quá áp lực. Cô 1000đ rất đáng iuuuuu",
    consent: CONSENT,
  },
  {
    id: "fb-phu-huynh",
    who: "Lời phụ huynh",
    quote:
      "[con] nói cô dạy dễ hiểu con rất thích nè. … Còn lại là sự nỗ lực tự giác và cố gắng của bạn nè. Chứ cô là tuyệt vời quá rồi. Gia đình sẽ cố gắng động viên để [con] tiến bộ hơn để không phụ lòng cô nè. Cuối cùng chị cảm ơn cô rất nhiều vì đã dạy [con]!",
    consent: CONSENT,
  },
  {
    id: "fb-genz",
    who: "Lời học viên",
    quote: "Em nói chứ học cô em tiếp thu dc quá tr từ mới, cô dạy rất dể hiểu, cô rất genz và rất thân thiệnnn",
    consent: CONSENT,
  },
];

export function getPublishableTestimonials(items: readonly Testimonial[]): Testimonial[] {
  return items.filter((t) => t.consent.publish && t.quote.trim() && (!t.pull || t.quote.includes(t.pull)));
}
