import { contact_us_image } from "../../Data/data"
import { fields } from "../../Data/form_fields"
import { Formik ,useFormik} from "formik"
import { initialState } from "../../Data/intial"
import { useLocation } from "react-router-dom";
import { Container,Row,Col } from "react-bootstrap"
import { useSearchParams } from "react-router-dom"
import * as yup from 'yup'
export function Contact()
{
  const [searchQuery,setSearchQuery] = useSearchParams();
  // const loc =useLocation()
  // console.log(loc.state.age)
  //  console.log(loc.state.name)
  console.log(searchQuery.get("query"))
    const formik =useFormik({
    initialValues:initialState
    ,
    validationSchema:yup.object({
      username:yup.string().required().min(3).max(10),
      feedback:yup.string().required().min(30).max(200),
      email:yup.string().required(),
      phone:yup.string().required().max(10).min(10).matches("/^\d+$/"),
      help:yup.string().required(),
    }),
    validateOnChange:false,
    onSubmit:(values)=>{
      {console.log(values)}
    }
})
    function form_handler(field)
    {
        switch(field.type)
        {
            case "select":
                return(
                    <>
                    <select
            name={field.name}
            value={formik.values[field.name]}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          >
                        <option>How can we help you</option>
                        {
                            field.options.map((option)=><option>{option}</option>)
                        }
                    </select>
                    {formik.errors[field.name] && formik.touched[field.name] && (
            <p>{formik.errors[field.name]}</p>
          )}
                    <br /><br />
                    </>
                )
                case "text":
                    return(
                    <>
                    <input name={field.name} placeholder={field.placeholder} {...formik.getFieldProps(field.name)}/>
                    {formik.errors[field.name] && formik.touched[field.name] && (
            <p>{formik.errors[field.name]}</p>
          )}
                    <br /><br />
                    </>
                )
            case "textarea":
                return (
                    <>
                    <textarea name={field.name} placeholder={field.placeholder} {...formik.getFieldProps(field.name)} style={{width:"400px"}}></textarea>
                    {formik.errors[field.name] && formik.touched[field.name] && (
            <p>{formik.errors[field.name]}</p>
          )}
                    <br /><br />
                    </>
                )
            default:
                return(
                    <>
                    <input name={field.name} placeholder={field.placeholder} {...formik.getFieldProps(field.name)}/>
                    {formik.errors[field.name] && formik.touched[field.name] && (
            <p>{formik.errors[field.name]}</p>
          )}
                    <br /><br />
                    </>
                )
            
        }
    }
    return(
        <>
        <img src={contact_us_image} alt="contact us " style={{zIndex:"-1",position: "absolute",height:"200px",width:"100%"}}/>
        <h1 style={{color:"white" ,marginTop:"70px",marginLeft:"250px"}}><b>We would love to hear from you!</b></h1>
        <br /><br /><br /><br />
        <Container>
            <Row>
                <Col style={{width:"400px"}}>
            <form onSubmit={formik.handleSubmit}>
        {fields.map((field)=>{
            return(
                form_handler(field)
            )
        })}
        <button style={{color:"white",backgroundColor:"red",border:"1px solid red",borderRadius:"5px"}} type="submit">Submit feedback</button>
        </form>
        </Col>
        <Col>
  <div
    style={{
      boxShadow: "0 0 12px rgba(0, 0, 0, 0.15)",
      borderRadius: "20px",
      padding: "20px",
      marginBottom: "20px",
      background: "#fff",
    }}
  >
    <h3>Report a Safety Emergency</h3>
    <p>
      We are committed to the safety of
      <br />
      everyone using Zomato.
    </p>
    <span style={{ color: "red", cursor: "pointer" }}>Report here</span>
  </div>

  <div
    style={{
      boxShadow: "0 0 12px rgba(0, 0, 0, 0.15)",
      borderRadius: "20px",
      padding: "20px",
      background: "#fff",
    }}
  >
    <h3>Issue with your live order?</h3>
    <p>
      Click on the 'Support' or 'Online
      <br />
      ordering help' section in your app to
      <br />
      connect to our customer support
      <br />
      team.
    </p>
  </div>
</Col>
        </Row>
        </Container>
        </>
    )
}