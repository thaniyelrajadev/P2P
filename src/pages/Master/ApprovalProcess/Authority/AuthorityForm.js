import React,{useState,useEffect} from "react";
import 'bootstrap/dist/css/bootstrap.css';
import {
  Container,
  Form,
  Button,
  Row,
  Col
  // InputGroup,
  // FormControl
} from "react-bootstrap";
import { useForm } from "react-hook-form";
import classes from '../../../../Components/Forms/CreateForm.module.css'
import {FcPlus} from 'react-icons/fc'
import Ctheme from "../../../../Components/Ctheme/Ctheme";

const positions = [
  { value: "Select", label: "Select" },
  { value: "Plant Manager", label: "Plant Manager" },
  { value: "Line Supervisor", label: "Line Supervisor" },
  { value: "Store Incharge", label: "Store Incharge" },
  { value: "Admin", label: "Admin" },
]

const approvalType = [
  { value: "Select", label: "Select" },
  { value: "Role Wise", label: "Role Wise" },
  { value: "User Only", label: "User Only" },
]

const activeStatus = [
  { value: "No", label: "No" },
  { value: "Yes", label: "Yes" },
]

const employees = [
  { value: "Select", label: "Select" },
  { value: "Product1", label: "Karthik" },
  { value: "Product2", label: "SundarRaj" },
]

function AuthorityForm(props) {
    const [showRoleForms,setRoleForms]=useState(false)
    const [showUserForms,setUserForms]= useState(false)
    const [defValues,setDefValues] = useState();
    const [deliveries,setDeliveries]=useState(props.deliveries)
    let { register, handleSubmit, formState:{errors}, watch, setError, clearErrors ,setValue,reset} = useForm( {defaultValues: {...defValues}});
    const addDeliveries = (values)=>{
        props.saveDeliveries(values);
        reset()
    }

    const loadReleatedForms=(approvalType)=>{
      if(approvalType=="Role Wise"){
        setRoleForms(true)
        setUserForms(false)
      }else{
        setRoleForms(true)
        setUserForms(true)
      }
    }

    useEffect(() => {
      reset(props.defaultValues)
    }, [props.defaultValues])
  return (
    <Form className={classes.formcon}>
   <Row style={{backgroundColor:Ctheme.colors.dgc,borderRadius:"1em",padding:'1rem'}}>
       <Col md={3}>
       <Form.Group key="lineNo">
                            <Form.Label htmlFor="lineNo">Sequence No</Form.Label>
                            <Form.Control type="text" id="seqNo" name="seqNo"
                            {...register("seqNo",{ required: "Seq No is Required" })} className={classes.formBorder}/>
                            {errors["seqNo"] && ((
                        <Form.Text className="text-danger">
                        {errors["seqNo"]['message']}
                        </Form.Text>
                     ))}
                        </Form.Group>
       </Col>
       <Col md={3}>
       <Form.Group key="lineNo">
                            <Form.Label htmlFor="lineNo">Approval Name</Form.Label>
                            <Form.Control type="text" id="approvalName" name="approvalName"
                            {...register("approvalName",{ required: "Approval Name is Required" })} className={classes.formBorder}/>
                            {errors["approvalName"] && ((
                        <Form.Text className="text-danger">
                        {errors["approvalName"]['message']}
                        </Form.Text>
                     ))}
                        </Form.Group>
       </Col>
       <Col md={3}>
       <Form.Group key="quantity">
                            <Form.Label htmlFor="quantity">Approval Type</Form.Label>
                            <Form.Select id="approvalType" name="approvalType"  
                                {...register("approvalType",{ required: "Select Approval Type" })} className={classes.formBorder} 
                                onChange={e=>{loadReleatedForms(e.target.value)}}>
                            {approvalType.map(({ value, label }, index) => <option value={value} >{label}</option>)}
                            </Form.Select>
                            {errors["approvalType"] && ((
                        <Form.Text className="text-danger" >
                        {errors["approvalType"]['message']}
                        </Form.Text>
                     ))}
                        </Form.Group>
       </Col>
       <Col md={3} >
       <Form.Group key="quantity">
                            <Form.Label htmlFor="quantity">Roles</Form.Label>
                            <Form.Select id="roleId" name="roleId"  
                                {...register("roleId",{ required: "Select Position" })} 
                                className={classes.formBorder} onChange={e=>{props.loadCatMaterials(e.target.value)}}
                                >
                            {props.roles.map(({ value, label }, index) => <option value={value} >{label}</option>)}
                            </Form.Select>
                            {errors["roleId"] && ((
                        <Form.Text className="text-danger" >
                        {errors["roleId"]['message']}
                        </Form.Text>
                     ))}
                        </Form.Group>
       </Col>
       <Col md={3}>
       <Form.Group key="deliveryDate">
                                <Form.Label htmlFor="deliveryDate">Activate Secondary</Form.Label>
                                <Form.Select id="secondaryStatus" name="secondaryStatus"  
                                {...register("secondaryStatus")} className={classes.formBorder} 
                                defaultValue={"No"}>
                            {activeStatus.map(({ value, label }, index) => <option value={value} >{label}</option>)}
                            </Form.Select>
                                {errors["secondaryStatus"] && ((
                            <Form.Text className="text-danger">
                            {errors["secondaryStatus"]['message']}
                            </Form.Text>
                         ))}
                            </Form.Group>
                          
       </Col>
       <Col md= {3}>
       <Form.Group key="deliveryDate">
                                <Form.Label htmlFor="deliveryDate">Is Active</Form.Label>
                                <Form.Select id="isActive" name="isActive"  
                                {...register("isActive")} className={classes.formBorder} 
                                defaultValue={"Yes"}>
                            {activeStatus.map(({ value, label }, index) => <option value={value} >{label}</option>)}
                            </Form.Select>
                                {errors["isActive"] && ((
                            <Form.Text className="text-danger">
                            {errors["isActive"]['message']}
                            </Form.Text>
                         ))}
                            </Form.Group>
                          
       </Col>

       <Col md={3}>
       <Form.Group key="deliveryDate">
                                <Form.Label htmlFor="deliveryDate">User</Form.Label>
                                <Form.Select id="userId" name="userId"  
                                {...register("userId")} className={classes.formBorder} 
                                onChange={e=>{props.loadUsers(e.target.value)}}>
                            {props.users.map(({ value, label }, index) => <option value={value} >{label}</option>)}
                            </Form.Select>
                                {errors["userId"] && ((
                            <Form.Text className="text-danger">
                            {errors["userId"]['message']}
                            </Form.Text>
                         ))}
                            </Form.Group>
                          
       </Col>
       <Col md={3}>
       <Form.Group key="deliveryDate">
                                <Form.Label htmlFor="deliveryDate">Secondary User</Form.Label>
                                <Form.Select id="secondaryUserId" name="secondaryUserId"  
                                {...register("secondaryUserId")} className={classes.formBorder} 
                                onChange={e=>{props.loadUsers(e.target.value)}}>
                            {props.users.map(({ value, label }, index) => <option value={value} >{label}</option>)}
                            </Form.Select>
                                {errors["secondaryUserId"] && ((
                            <Form.Text className="text-danger">
                            {errors["secondaryUserId"]['message']}
                            </Form.Text>
                         ))}
                            </Form.Group>
                          
       </Col>
       <Form.Control type="hidden" id="approvalProcessId" name="approvalProcessId"
                             {...register("approvalProcessId") }  value={props.approvalProcessId ? props.approvalProcessId : "" }
                             className={classes.formBorder}
                            />

                          <Form.Control type="hidden" id="approvalAuthorityId" name="approvalAuthorityId"
                             {...register("approvalAuthorityId") }  value={props.authorities ? props.autgorities.approvalAuhorityId : "" }
                             className={classes.formBorder}
                            />
                            <Col md={4}></Col>
                            <Col md={4}></Col>
                            <Col md={2}></Col>

       <Col md={2}> <a><FcPlus size={38} className={classes.btnextra} onClick={handleSubmit(addDeliveries)} hover/></a></Col>
   </Row></Form>
  )
}

export default AuthorityForm
