import { accordion } from "../../Data/data"
import { Accordion,AccordionBody,AccordionItem } from "react-bootstrap"
export function Explore()
{
    return(
        <>
        <Accordion defaultActiveKey="0">
            {accordion.map((acc)=>{
                return(
                <Accordion.Item style={{marginTop:"20px"}} eventKey={acc.id}>
        <Accordion.Header>{acc.title}</Accordion.Header>
        <Accordion.Body>
            {acc.data.join(" • ")}
        </Accordion.Body>
      </Accordion.Item>
                )
            })
        
}
      </Accordion>
        </>
    )
}