import { Container, Section } from '@/components/layout';
import { Card, MediaImage } from '@/components/ui';
import type { TeamMember } from '@/types';

export interface AboutTeamProps {
  heading: string;
  members: readonly TeamMember[];
}

export function AboutTeam({ heading, members }: AboutTeamProps) {
  if (members.length === 0) {
    return null;
  }

  return (
    <Section tone="parchment" ariaLabelledBy="about-team-heading">
      <Container>
        <div className="space-y-10">
          <h2
            id="about-team-heading"
            className="font-display text-3xl sm:text-4xl font-semibold text-ink"
          >
            {heading}
          </h2>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-6">
            {members.map((member) => (
              <Card
                key={member.name}
                tone="light"
                media={
                  <MediaImage
                    label={member.imageLabel}
                    preset="earth"
                    alt={member.name}
                    sizes="(max-width: 767px) 100vw, 380px"
                    className="w-full border-0 border-b border-parchment-deep"
                  />
                }
              >
                <div className="space-y-2">
                  <h3 className="font-display text-[22px] font-semibold text-ink">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-green">
                    {member.role}
                  </p>
                  <p className="text-xs text-text-muted">{member.languages}</p>
                  <p className="text-sm text-text-body leading-relaxed pt-1">
                    {member.line}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
