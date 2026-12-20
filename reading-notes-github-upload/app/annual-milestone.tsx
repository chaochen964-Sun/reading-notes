import type { ReactNode } from "react";

export const annualMilestoneId = "cycle-35-annual-2026";

export function AnnualMilestone({ title, archive }: { title: string; archive: ReactNode }) {
  return <article className="annual-milestone">
    <div className="milestone-hero">
      <div>
        <h1>{title === "阅读的边界，思想的旷野" ? <>阅读的边界<br />思想的旷野</> : title}</h1>
        <p className="milestone-date"><time dateTime="2026-12-19">2026 年 12 月 19 日</time> · 首次年终总结会</p>
        <p>两年的共读，让我们读到了原本不会拿起的书，也让不同的阅读经验有了相遇的地方。</p>
      </div>
      <figure>
        <img src="/milestones/f2f-2026.jpg" width={1448} height={1086} alt="2026 年刊封面上的读书会成员合照插画" />
        <figcaption>原年刊封面插画</figcaption>
      </figure>
    </div>
    <nav aria-label="本期目录"><a href="#milestone-books">回顾书单</a><a href="#milestone-discussion">桌上的话题</a><a href="#milestone-people">致谢与 2027</a><a href="#milestone-pdf">完整年刊</a></nav>
  <section id="milestone-books">
    <h2>阅读的回响</h2>
    <p>年终聚会上，大家重新谈起 14 本留下印象的书。每一本都记录着一段不同的阅读经验。</p>
    <ul className="books">
      <li>《斯通纳》</li><li>《莫失莫忘》</li><li>《明亮的夜晚》</li><li>《鱼不存在》</li><li>《恶意》</li><li>《时间的秩序》</li><li>《卡拉马佐夫兄弟》</li><li>《我的骨头没有忘记》</li><li>《夜晚的潜水艇》</li><li>《嘉峪关外》</li><li>《没有墓碑的草原上》</li><li>《素食者》</li><li>《绝叫》</li><li>《金阁寺》</li>
    </ul>
    <p><strong>本期提及的作家</strong>　陀思妥耶夫斯基、库切、川上弘美</p>
  </section>
  <section id="milestone-discussion">
    <h2>从书页聊到书页之外</h2>
    <div className="topics">
      <div><h3>文学留下的痕迹</h3><p>从《我的骨头没有忘记》谈创伤与生命经验，从《素食者》走近韩国女性文学。读过厚重的《卡拉马佐夫兄弟》，也能在《恶意》的推理叙事里换一口气。</p></div>
      <div><h3>基督教专题讲座</h3><p>由会员主讲的讲座让大家接触了原先不熟悉的知识。过去两年的专题讲座与观影交流，也让读书会有了更多相聚的理由。</p></div>
      <div><h3>当艺术遇见 AI</h3><p>艺术的价值如何判断？AI 对创作带来的冲击与助力各是什么？创作门槛降低之后，文化与艺术会怎样变化？</p></div>
      <div><h3>我们为什么一起读</h3><p>书单变宽了，阅读多了动力，也更常听见与自己不同的理解。这些是成员在年终交流中反复提到的收获。</p></div>
    </div>
  </section>
  <section className="closing" id="milestone-people">
    <h2>2027，继续探索</h2>
    <p>感谢 Michael 促成大家的相遇，感谢宝石 Ruby 整理会后总结与音频。也感谢琴子、Aspace，以及所有为读书会提供场地与支持的小伙伴。</p>
    <p>新的一年，期待更多朋友带着各自的知识背景、审美趣味和看问题的方式来到这里。愿我们始终保有阅读的热情、独立思考的能力，以及对未知世界的好奇心。</p>
    <blockquote>一章结束，故事未完。</blockquote>
  </section>
    <div className="milestone-archive" id="milestone-pdf">{archive}</div>
  </article>;
}
