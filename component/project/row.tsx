import { Badge, Col, Row } from 'reactstrap';
import { DateTime } from 'luxon';
import { PropsWithChildren } from 'react';
import { IProject } from './IProject';
import { CommonRows } from '../common/CommonRow';
import { IRow } from '../common/IRow';
import Util from '../common/Util';
import { EmptyRowCol } from '../common';
import { Style } from '../common/Style';

export default function ProjectRow({ payload }: PropsWithChildren<{ payload: IProject.Payload }>) {
  return (
    <EmptyRowCol>
      {payload.list.map((item, index) => {
        return (
          <div key={index.toString()}>
            <CommonRows payload={serialize(item)} index={index} />

            {item.skillKeywords && item.skillKeywords.length > 0 && (
              <Row className="mt-0">
                <Col sm={12} md={3} className="text-md-right" />
                <Col sm={12} md={9}>
                  {createSkillKeywords(item.skillKeywords)}
                </Col>
              </Row>
            )}
          </div>
        );
      })}
    </EmptyRowCol>
  );
}

function createSkillKeywords(skillKeywords?: string[]) {
  if (!skillKeywords || skillKeywords.length === 0) {
    return null;
  }
  return (
    <div aria-label="사용 기술">
      {skillKeywords.map((keyword, index) => (
        <Badge
          style={Style.skillKeywordBadge}
          key={index.toString()}
          color="secondary"
          className="mr-1"
        >
          {keyword}
        </Badge>
      ))}
    </div>
  );
}

function serialize(payload: IProject.Item): IRow.Payload {
  const DATE_FORMAT = Util.LUXON_DATE_FORMAT;
  const startedAt = DateTime.fromFormat(payload.startedAt, DATE_FORMAT.YYYY_LL).toFormat('yyyy.LL');
  const title = (() => {
    if (payload.endedAt) {
      const endedAt = DateTime.fromFormat(payload.endedAt, DATE_FORMAT.YYYY_LL).toFormat('yyyy.LL');
      return startedAt === endedAt ? startedAt : `${startedAt} ~ ${endedAt}`;
    }
    return `${startedAt} ~`;
  })();

  return {
    left: {
      title,
    },
    right: {
      title: payload.title,
      subTitle: payload.where,
      descriptions: payload.descriptions,
    },
  };
}
